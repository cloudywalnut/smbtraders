import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain">
      <div className="wrap flex min-h-[70vh] flex-col justify-center py-24">
        <p className="label text-char/60">Error 404 · Line item not found</p>
        <h1 className="display mt-6 text-[clamp(4rem,12vw,11rem)] font-black">
          Out of stock<span className="text-smb">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-xl text-char">
          This page isn&apos;t on our shelves, but whatever you were looking for, we can probably source it.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/catalogue" className="notch bg-ink px-6 py-4 pr-9 font-semibold text-paper hover:bg-smb">Browse catalogue</Link>
          <Link href="/quote" className="border border-ink px-6 py-4 font-semibold hover:bg-ink hover:text-paper">Request it</Link>
        </div>
      </div>
    </section>
  );
}
