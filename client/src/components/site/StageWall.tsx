import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cld, type EventPhoto } from "@/lib/archive";

/**
 * StageWall: the archive rendered as a curved LED stage screen.
 * Every tile is a real Pan Eventz photograph. Moving-head beams sweep above,
 * haze drifts through the light, and the ring turns on its own, slowly and
 * continuously, reporting whichever production is at centre stage.
 */

type Props = {
  photos: EventPhoto[];
  /** called when a different photo (index into `photos`) reaches centre stage */
  onCenter?: (index: number) => void;
  /** radians per second; one full turn of the 18-panel ring takes about 90 s at 0.07 */
  speed?: number;
  className?: string;
  onReady?: () => void;
};

const TILE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TILE_FRAG = /* glsl */ `
  uniform sampler2D map;
  uniform float uLit;
  uniform float uFocus;
  uniform float uLoaded;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(map, vUv).rgb;
    // LED pixel pitch
    vec2 g = fract(vUv * vec2(240.0, 150.0));
    float px = smoothstep(0.0, 0.2, g.x) * smoothstep(1.0, 0.8, g.x) * smoothstep(0.0, 0.2, g.y) * smoothstep(1.0, 0.8, g.y);
    c *= mix(0.84, 1.0, px);
    // panels away from centre stage sit darker and warmer
    float lit = clamp(uLit + uFocus * 0.35, 0.0, 1.0);
    c *= mix(0.22, 1.12, lit);
    c = mix(c * vec3(1.06, 0.9, 0.66), c, lit);
    // faint refresh shimmer
    c *= 0.97 + 0.03 * sin(uTime * 2.0 + vUv.y * 40.0);
    // panel seams
    vec2 e = smoothstep(0.0, 0.025, vUv) * smoothstep(1.0, 0.975, vUv);
    c *= e.x * e.y;
    c = mix(vec3(0.018, 0.016, 0.02), c, uLoaded);
    gl_FragColor = vec4(c, 1.0);
  }
`;

const BEAM_VERT = /* glsl */ `
  varying float vH;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    vH = clamp(1.0 + position.y / 14.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vH;
  varying vec3 vN;
  varying vec3 vView;
  void main() {
    float rim = pow(1.0 - abs(dot(vN, vView)), 1.6);
    float a = (1.0 - rim) * pow(vH, 1.4) * uStrength;
    gl_FragColor = vec4(uColor, a);
  }
`;

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function StageWall({ photos, onCenter, speed = 0.07, className = "relative", onReady }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const centerCb = useRef(onCenter);
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");

  centerCb.current = onCenter;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(!reduced && webglAvailable() ? "webgl" : "static");
  }, []);

  useEffect(() => {
    if (mode !== "webgl" || !host.current) return;
    const el = host.current;
    const isSmall = el.clientWidth < 768;

    const COLS = isSmall ? 14 : 18;
    const ROWS = 3;
    const R = 8;
    const tileW = ((Math.PI * 2 * R) / COLS) * 0.94;
    const tileH = tileW / 1.5; // 3:2, the archive's native frame
    const rowGap = tileH * 1.08;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 1.75));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.setClearColor(0x050505, 1);
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, R * 0.9, R * 2.2);

    const camera = new THREE.PerspectiveCamera(isSmall ? 64 : 52, el.clientWidth / el.clientHeight, 0.1, 60);
    camera.position.set(0, 0.2, R * 0.55);

    const ring = new THREE.Group();
    scene.add(ring);

    // Place photos: centre row holds the featured order, outer rows the rest.
    const total = COLS * ROWS;
    const ordered: EventPhoto[] = [];
    for (let i = 0; i < total; i++) ordered.push(photos[i % photos.length]);
    const featuredCount = Math.min(photos.length, COLS);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const geo = new THREE.PlaneGeometry(tileW, tileH, 1, 1);
    const tiles: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; theta: number; photoIndex: number }[] = [];
    let loadedCount = 0;
    const texSize = isSmall ? 384 : 560;

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const theta = (col / COLS) * Math.PI * 2 + (row === 1 ? 0 : (row === 0 ? 0.5 : -0.5) * ((Math.PI * 2) / COLS));
        let photoIndex: number;
        if (row === 1) photoIndex = col % featuredCount;
        else photoIndex = (featuredCount + row * COLS + col) % photos.length;
        const photo = photos[photoIndex] ?? ordered[0];

        const mat = new THREE.ShaderMaterial({
          vertexShader: TILE_VERT,
          fragmentShader: TILE_FRAG,
          uniforms: {
            map: { value: null },
            uLit: { value: 0 },
            uFocus: { value: 0 },
            uLoaded: { value: 0 },
            uTime: { value: 0 },
          },
          fog: false,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(R * Math.sin(theta), (1 - row) * rowGap, -R * Math.cos(theta));
        mesh.rotation.y = -theta;
        ring.add(mesh);
        tiles.push({ mesh, mat, theta, photoIndex });

        loader.load(
          // padded, never cropped: portraits sit inside the panel on stage black
          cld(photo.url, { w: texSize, h: Math.round(texSize / 1.5), crop: "pad", q: "eco" }),
          (tex) => {
            tex.colorSpace = THREE.NoColorSpace;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
            mat.uniforms.map.value = tex;
            loadedCount++;
            if (loadedCount === Math.min(COLS, 8)) onReady?.();
          },
          undefined,
          () => {
            loadedCount++;
          }
        );
      }
    }

    // Moving-head beams
    const beamGeo = new THREE.ConeGeometry(2.4, 14, 48, 1, true);
    beamGeo.translate(0, -7, 0);
    const beams: { mesh: THREE.Mesh; phase: number; x: number }[] = [];
    const beamColors = [0xf2d58a, 0xf6ecd6, 0xe7c25a];
    [-5.5, 0, 5.5].forEach((x, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: BEAM_VERT,
        fragmentShader: BEAM_FRAG,
        uniforms: { uColor: { value: new THREE.Color(beamColors[i]) }, uStrength: { value: i === 1 ? 0.16 : 0.11 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(beamGeo, mat);
      mesh.position.set(x, 6.4, -2);
      scene.add(mesh);
      beams.push({ mesh, phase: i * 1.7, x });
    });

    // Haze
    const hazeCount = isSmall ? 220 : 420;
    const hazePos = new Float32Array(hazeCount * 3);
    for (let i = 0; i < hazeCount; i++) {
      hazePos[i * 3] = (Math.random() - 0.5) * 18;
      hazePos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      hazePos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const hazeGeo = new THREE.BufferGeometry();
    hazeGeo.setAttribute("position", new THREE.BufferAttribute(hazePos, 3));
    const haze = new THREE.Points(
      hazeGeo,
      new THREE.PointsMaterial({ color: 0xf2e8d5, size: 0.035, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    scene.add(haze);

    // Interaction state
    let angle = 0;
    let velocity = 0; // eases up to `speed` so the first turn starts without a jolt
    let lastCenter = -1;
    let scrollEased = 0;
    let mouseX = 0;
    let mouseY = 0;
    let camX = 0;
    let camY = 0.2;
    let scrollP = 0;
    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const middleRow = tiles.filter((tl) => Math.abs(tl.mesh.position.y) < 0.01);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouseY = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      scrollP = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    };
    const onResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) loop();
    });
    io.observe(el);
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const onVis = () => {
      if (!document.hidden && visible && !raf) loop();
    };
    document.addEventListener("visibilitychange", onVis);

    const TAU = Math.PI * 2;
    const wrap = (a: number) => {
      a = (a + Math.PI) % TAU;
      if (a < 0) a += TAU;
      return a - Math.PI;
    };

    function loop() {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // constant, continuous turn: no cues, no snapping
      velocity += (speed - velocity) * Math.min(1, dt * 0.8);
      angle += velocity * dt;
      scrollEased += (scrollP - scrollEased) * Math.min(1, dt * 4);
      ring.rotation.y = angle + scrollEased * 0.5;

      camX += (mouseX * 0.55 - camX) * Math.min(1, dt * 2.5);
      camY += (0.2 - mouseY * 0.35 - camY) * Math.min(1, dt * 2.5);
      camera.position.set(camX, camY, R * (0.55 - scrollEased * 0.42));
      camera.lookAt(camX * 0.25, isSmall ? -0.6 : -1.15, -R);

      // which middle-row panel is closest to centre stage right now
      let center = middleRow[0];
      let best = Infinity;
      for (const tl of middleRow) {
        const a = Math.abs(wrap(tl.theta - ring.rotation.y));
        if (a < best) {
          best = a;
          center = tl;
        }
      }
      if (center && center.photoIndex !== lastCenter) {
        lastCenter = center.photoIndex;
        centerCb.current?.(center.photoIndex);
      }

      for (const tl of tiles) {
        const a = Math.abs(wrap(tl.theta - ring.rotation.y));
        const lit = Math.max(0, 1 - a / 0.95);
        const u = tl.mat.uniforms;
        u.uLit.value = lit * lit;
        u.uFocus.value += ((tl === center ? 1 : 0) - u.uFocus.value) * Math.min(1, dt * 1.5);
        if (u.map.value) u.uLoaded.value = Math.min(1, u.uLoaded.value + dt * 1.6);
        u.uTime.value = t;
      }

      for (const b of beams) {
        b.mesh.rotation.z = Math.sin(t * 0.35 + b.phase) * 0.42;
        b.mesh.rotation.x = 0.32 + Math.cos(t * 0.27 + b.phase) * 0.12;
      }
      haze.rotation.y = t * 0.01;
      const hp = hazeGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < hazeCount; i++) {
        let y = hp.getY(i) + dt * 0.08;
        if (y > 4.5) y = -4.5;
        hp.setY(i, y);
      }
      hp.needsUpdate = true;

      renderer.render(scene, camera);
    }
    onScroll();
    loop();

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      tiles.forEach((tl) => {
        (tl.mat.uniforms.map.value as THREE.Texture | null)?.dispose();
        tl.mat.dispose();
      });
      geo.dispose();
      beamGeo.dispose();
      beams.forEach((b) => (b.mesh.material as THREE.Material).dispose());
      hazeGeo.dispose();
      (haze.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // photos are static archive data; rebuild only if the list identity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, photos]);

  if (mode === "static") {
    const p = photos[0];
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={cld(p.url, { w: 1800 })}
          alt=""
          className="absolute inset-0 h-full w-full object-contain opacity-70 md:object-cover"
        />
      </div>
    );
  }

  return <div ref={host} className={`overflow-hidden ${className}`} />;
}
