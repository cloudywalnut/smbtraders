import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { formatDate, getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.dek, openGraph: { type: "article", title: p.title, description: p.dek } } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="grain border-b border-ink/10">
          <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
            <p className="label flex flex-wrap gap-x-4 gap-y-2 text-char/60">
              <Link href="/blog" className="hover:text-smb">← Journal</Link>
              <span className="text-smb">{post.tag}</span>
              <span>{formatDate(post.date)}</span>
              <span>{post.readMins} min read</span>
            </p>
            <h1 className="headline rise mt-8 text-[clamp(2.5rem,5.2vw,4.6rem)]">{post.title}</h1>
            <p className="rise mt-6 max-w-3xl text-xl leading-relaxed text-char [animation-delay:.1s]">{post.dek}</p>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-16 md:px-10 lg:grid-cols-[1fr_220px]">
          <div className="prose-smb max-w-[68ch]">
            {post.body.map((b, i) => {
              if (b.t === "p") return <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-shoulders)] first-letter:text-[5.2rem] first-letter:font-black first-letter:leading-[0.8] first-letter:text-smb" : ""}>{b.text}</p>;
              if (b.t === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.t === "quote") return <blockquote key={i}>{b.text}</blockquote>;
              return (
                <ul key={i}>
                  {b.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              );
            })}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-ink p-6 text-paper">
              <p className="label text-smb-bright">Need a price?</p>
              <p className="display mt-3 text-3xl font-black">Send us your list.</p>
              <Link href="/quote" className="label mt-5 inline-block border-b border-smb-bright pb-1 text-smb-bright">
                Build a quote →
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-ink/10 bg-paper-2">
        <div className="mx-auto grid max-w-[1100px] gap-8 px-5 py-16 md:grid-cols-2 md:px-10">
          {others.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group border-t-2 border-ink pt-5">
              <span className="label text-smb">{p.tag}</span>
              <h2 className="headline mt-3 text-[1.7rem] group-hover:text-smb">{p.title}</h2>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
