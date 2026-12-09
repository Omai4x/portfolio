import { Reveal } from "./reveal";

type Props = { tag: string; title: string; muted?: string; intro?: string; children?: React.ReactNode };

/** Opening block for the inner pages. */
export function PageHeader({ tag, title, muted, intro, children }: Props) {
  return (
    <header className="border-b border-line pt-36 pb-14 sm:pt-44">
      <div className="container-page">
        <Reveal>
          <p className="tag">{tag}</p>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(2.8rem,7vw,6rem)] leading-[0.95]">
            {title} {muted && <span className="text-muted">{muted}</span>}
          </h1>
          {intro && <p className="lead mt-7 max-w-[56ch]">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
