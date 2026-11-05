export function PageHeading({ title }: { title: string }) {
  return (
    <div className="mx-auto mb-14 max-w-[800px] text-center">
      <h1 className="mb-5 text-3xl font-normal tracking-[2px] uppercase">{title}</h1>
      <div aria-hidden className="mx-auto h-0.5 w-[60px] bg-gold" />
    </div>
  )
}
