type Props = { index: string; title: string; children?: React.ReactNode };

export function SectionHeading({ index, title, children }: Props) {
  return (
    <div className="mb-10 grid gap-4 border-t border-line pt-6 md:mb-14 md:grid-cols-12">
      <p className="label md:col-span-3">
        {index} — {title}
      </p>
      {children && <div className="md:col-span-9">{children}</div>}
    </div>
  );
}
