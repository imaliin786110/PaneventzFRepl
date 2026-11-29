import type { ReactNode } from "react";
import { Link } from "wouter";
import Photo from "./Photo";

type Props = {
  cue: string;
  title: ReactNode;
  lede?: ReactNode;
  photo?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
};

/** Interior page opener: a lit photo plate with the page title set large over it. */
export default function PageHero({ cue, title, lede, photo, crumbs, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[72px]">
      {photo && (
        <div className="absolute inset-0" aria-hidden="true">
          <Photo src={photo} priority sizes="100vw" alt="" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,#050505_8%,rgba(5,5,5,0.6)_55%,rgba(5,5,5,0.85))]" />
        </div>
      )}
      <div className="wrap relative pb-16 pt-20 sm:pb-24 sm:pt-28 lg:pt-36">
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
        <p className="cue">{cue}</p>
        <h1 className="t-1 mt-5 max-w-5xl text-spot">{title}</h1>
        {lede && <p className="t-lede measure mt-7 text-spot/75">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
