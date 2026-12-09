import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center pt-[150px] pb-24">
      <p className="tag">404</p>
      <h1 className="mt-4 text-6xl">Nothing here. · Rien ici.</h1>
      <Link href="/" className="pill pill-line mt-8 self-start">
        ← Home · Accueil
      </Link>
    </section>
  );
}
