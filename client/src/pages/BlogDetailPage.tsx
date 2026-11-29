import { useState, type ReactNode } from "react";
import { Link, useParams } from "wouter";
import { useApiOrBundled, bundledBlog } from "@/lib/content";
import { Link2, Check } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import Photo from "@/components/site/Photo";
import { formatDate, postCover, readingTime, type BlogPost } from "@/lib/blog";
import { whatsappLink } from "@/lib/site";

/** Turns plain text with blank-line paragraphs, "## " headings and "- " lists into article markup. */
function formatContent(text: string): ReactNode[] {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((b, i) => {
    if (/^#{2,3}\s/.test(b)) return <h2 key={i} className="t-3 mt-12 text-spot">{b.replace(/^#{2,3}\s/, "")}</h2>;
    const lines = b.split("\n");
    if (lines.every((l) => /^[-*]\s/.test(l)))
      return (
        <ul key={i} className="mt-6 space-y-2">
          {lines.map((l, j) => (
            <li key={j} className="flex gap-3">
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-tungsten" aria-hidden="true" />
              <span>{l.replace(/^[-*]\s/, "")}</span>
            </li>
          ))}
        </ul>
      );
    return (
      <p key={i} className="mt-6">
        {b}
      </p>
    );
  });
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data = [], isLoading } = useApiOrBundled<BlogPost[]>("/api/blog", bundledBlog as BlogPost[]);
  const [copied, setCopied] = useState(false);
  const post = data.find((p) => p.slug === slug);
  const more = data.filter((p) => p.slug !== slug).slice(0, 2);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post?.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* user cancelled the share sheet */
    }
  };

  if (isLoading) {
    return (
      <PageLayout>
        <div className="wrap min-h-[70vh] pt-40 text-haze">Loading article…</div>
      </PageLayout>
    );
  }

  if (!post) {
    return (
      <PageLayout>
        <SEO title="Article not found" noindex />
        <div className="wrap min-h-[70vh] pt-40">
          <h1 className="t-1 text-spot">This article isn't here.</h1>
          <p className="mt-4 text-haze">It may have been moved or renamed.</p>
          <Link href="/blog" className="btn-primary mt-8">
            Back to the journal
          </Link>
        </div>
      </PageLayout>
    );
  }

  const cover = postCover(post);

  return (
    <PageLayout>
      <SEO
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        ogImage={cover.url}
        schema={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          datePublished: post.publishDate,
          author: { "@type": "Person", name: post.author },
          publisher: { "@type": "Organization", name: "Pan Eventz" },
        }}
      />
      <article>
        <header className="wrap pt-36 sm:pt-44">
          <nav aria-label="Breadcrumb" className="text-sm text-haze">
            <Link href="/blog" className="hover:text-tungsten">
              Journal
            </Link>{" "}
            <span aria-hidden="true">/</span> {post.category}
          </nav>
          <h1 className="t-1 mt-6 max-w-5xl text-spot">{post.title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-spot/10 pt-6 text-sm text-haze">
            <span className="text-spot">
              {post.author}
              {post.authorTitle ? `, ${post.authorTitle}` : ""}
            </span>
            {post.publishDate && <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time>}
            <span>{readingTime(post.content)} min read</span>
            <button onClick={handleShare} className="ml-auto inline-flex items-center gap-2 rounded-full border border-spot/20 px-4 py-2 text-spot hover:border-tungsten hover:text-tungsten">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
              {copied ? "Link copied" : "Share"}
            </button>
          </div>
        </header>

        <div className="wrap mt-12">
          <div className="overflow-hidden rounded-[18px]">
            <Photo src={cover.url} ratio={21 / 9} priority sizes="100vw" alt="" className="w-full object-cover" />
          </div>
        </div>

        <div className="wrap mt-14 pb-20">
          <div className="mx-auto max-w-[68ch] text-[1.12rem] leading-[1.75] text-spot/85">
            <p className="t-lede text-spot">{post.excerpt}</p>
            {formatContent(post.content)}
          </div>
        </div>
      </article>

      <section className="border-t border-spot/10 bg-stage py-20" aria-labelledby="next-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="next-title" className="t-2 text-spot">
              Planning something like this?
            </h2>
            <a href={whatsappLink(`Hi Pan Eventz, I read "${post.title}" and would like to discuss an event.`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              Talk to the team
            </a>
          </div>
          {more.length > 0 && (
            <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              {more.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <Photo src={postCover(p).url} ratio={16 / 10} sizes="30vw" alt="" className="w-full rounded-[18px] object-cover" />
                    <h3 className="mt-4 font-display text-2xl font-bold text-spot group-hover:text-tungsten">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
