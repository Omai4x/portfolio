import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label">404</p>
      <h1 className="mt-4 font-serif text-6xl tracking-tight">Nothing here.</h1>
      <Link href="/" className="link-underline mt-8 self-start text-muted hover:text-fg">
        ← Back home
      </Link>
    </section>
  );
}
