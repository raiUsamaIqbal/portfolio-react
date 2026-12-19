type SectionTitleProps = {
  children: string
  label?: string
  accent?: string
  id?: string
}

export function SectionTitle({ children, label, accent, id }: SectionTitleProps) {
  return (
    <div className="section-title">
      <p className="eyebrow">{label ?? children}</p>
      <h2 id={id}>
        {children}
        {accent ? <span> {accent}.</span> : '.'}
      </h2>
    </div>
  )
}
