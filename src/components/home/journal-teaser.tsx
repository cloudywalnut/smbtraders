import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { formatDate, posts } from "@/lib/posts";

export function JournalTeaser() {
  return (
    <section className="border-t border-ink/10 bg-paper-2">
      <div className="wrap py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow code="05">The journal</Eyebrow>
            <h2 className="headline mt-6 text-5xl md:text-6xl">Notes from the supply line</h2>
          </div>
          <Link href="/blog" className="label hidden border-b border-ink pb-1 hover:text-smb md:inline">
            All articles →
          </Link>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col border-t-2 border-ink pt-6">
              <div className="label flex justify-between text-char/60">
                <span className="text-smb">{post.tag}</span>
                <span>{formatDate(post.date)}</span>
              </div>
              <h3 className={`headline mt-5 group-hover:text-smb ${i === 0 ? "text-[2.1rem]" : "text-[1.7rem]"}`}>
                {post.title}
              </h3>
              <p className="mt-4 text-char/80">{post.dek}</p>
              <span className="label mt-auto pt-6 text-char/50">{post.readMins} min read →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
