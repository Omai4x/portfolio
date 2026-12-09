import { Reveal } from "./reveal";
import { RevealText } from "@/components/reveal-text";

type Props = { tag: string; title: string; muted?: string; intro?: string; children?: React.ReactNode };

/** Opening block for the inner pages. */
export function PageHeader({ tag, title, muted, intro, children }: Props) {
  return (
    <header className="border-b border-line pt-36 pb-14 sm:pt-44">
      <div className="container-page">
        <Reveal>
          <p className="tag">{tag}</p>
        </Reveal>
        <h1 className="mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]">
          <RevealText text={title} delay={0.1} />
          {muted && (
            <>
              {" "}
              <RevealText text={muted} className="text-muted" delay={0.3} />
            </>
          )}
        </h1>
        <Reveal delay={0.35}>
          {intro && <p className="lead mt-7 max-w-[56ch]">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </header>
  );
}
