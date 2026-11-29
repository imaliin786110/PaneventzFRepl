import type { ReactNode } from "react";
import { Link } from "wouter";
import Photo from "./Photo";
import StageLights from "./StageLights";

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

/** Interior page opener: a lit photo plate with the page title set large over it. */
export default function PageHero({ title, subtitle, lede, photo, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[72px]">
      <StageLights rig="moving-heads" gels={["violet", "amber", "magenta", "cyan"]} intensity={0.8} className="z-[1]" />
      {photo && (
        // phones: the full photo, uncropped, above the title; larger screens: a lit backdrop
        <div className="relative md:absolute md:inset-0" aria-hidden="true">
          <Photo src={photo} priority sizes="100vw" alt="" className="h-auto w-full opacity-80 md:h-full md:object-cover md:opacity-45" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,5,0.25),rgba(5,5,5,0)_40%,#050505)] md:bg-[linear-gradient(to_top,#050505_8%,rgba(5,5,5,0.6)_55%,rgba(5,5,5,0.85))]" />
        </div>
      )}
      <div className={`wrap relative z-[2] pb-16 sm:pb-24 lg:pt-36 ${photo ? "-mt-10 pt-0 md:mt-0 md:pt-28" : "pt-20 sm:pt-28"}`}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-haze">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-tungsten">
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
        <h1 className="t-1 max-w-5xl text-spot">{title}</h1>
        {subtitle && <p className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-tight text-tungsten">{subtitle}</p>}
        {lede && <p className="t-lede measure mt-7 text-spot/75">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
