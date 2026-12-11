import { lazy, Suspense, useMemo, type ReactNode } from "react";
import { Link } from "wouter";
import Photo from "./Photo";
import { eventPhotos, featuredEventPhotos } from "@/lib/archive";
import { useIdleMount } from "@/hooks/useIdleMount";

const StageWall = lazy(() => import("@/components/site/StageWall"));

type Props = {
  /** legacy eyebrow text; no longer rendered (headings carry their own weight) */
  cue?: string;
  /** a real subtitle shown under the title */
  subtitle?: string;
  title: ReactNode;
  lede?: ReactNode;
  photo?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
};

/** Interior page opener: shares HomePage's 3D StageWall backdrop with mobile-first stage falloff. */
export default function PageHero({ title, subtitle, lede, photo, crumbs, children }: Props) {
  const showWall = useIdleMount(1800);
  const wallPhotos = useMemo(() => {
    const landscape = eventPhotos.filter((p) => p.orientation === "landscape");
    const base = [...featuredEventPhotos, ...landscape.filter((p) => !featuredEventPhotos.some((f) => f.id === p.id))];
    if (!photo) return base;
    const match = eventPhotos.find((p) => p.url === photo);
    return match ? [match, ...base.filter((p) => p.id !== match.id)] : base;
  }, [photo]);

  const fallbackUrl = photo ?? wallPhotos[0]?.url;

  return (
    <section className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden bg-ink pt-[72px] sm:min-h-[74svh]">
      {fallbackUrl && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Photo src={fallbackUrl} priority sizes="100vw" alt="" className="h-full w-full object-cover opacity-50" />
        </div>
      )}
      {showWall && (
        <Suspense fallback={null}>
          <StageWall photos={wallPhotos} className="absolute inset-0" />
        </Suspense>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#050505_24%,rgba(5,5,5,0.72)_54%,rgba(5,5,5,0.35)_100%)] sm:bg-[linear-gradient(to_top,#050505_10%,rgba(5,5,5,0.62)_38%,rgba(5,5,5,0.28)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(5,5,5,0.55),rgba(5,5,5,0)_45%)] sm:block"
        aria-hidden="true"
      />

      <div className="wrap relative z-10 pb-12 pt-14 sm:pb-20 sm:pt-28">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-haze">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-[36px] items-center hover:text-tungsten">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-spot">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="t-1 max-w-5xl text-spot drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">{title}</h1>
        {subtitle && (
          <p className="mt-4 font-display text-[clamp(1.35rem,2.4vw,2.2rem)] font-bold leading-tight text-tungsten">
            {subtitle}
          </p>
        )}
        {lede && <p className="t-lede measure mt-5 text-spot/80 sm:mt-7">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
