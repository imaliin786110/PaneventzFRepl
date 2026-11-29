import buffer from "node:buffer";

// Node.js 25+ / 26 compatibility polyfill for legacy dependencies (jwa / buffer-equal-constant-time)
if (typeof (buffer as any).SlowBuffer === "undefined") {
  (buffer as any).SlowBuffer = buffer.Buffer;
}
if (typeof (globalThis as any).SlowBuffer === "undefined") {
  (globalThis as any).SlowBuffer = buffer.Buffer;
}
