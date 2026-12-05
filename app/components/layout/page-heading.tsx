/** A page's H1, on the same measure as the text below it. */
export function PageHeading({ title }: { title: string }) {
  return (
    <div className="mx-auto mb-10 max-w-200">
      <h1 className="text-[clamp(34px,4vw,52px)] leading-[1.05] tracking-[-0.01em]">{title}</h1>
    </div>
  );
}
