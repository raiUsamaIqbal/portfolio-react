type SectionTitleProps = {
  children: string
  accent?: string
  id: string
}

export function SectionTitle({ children, accent, id }: SectionTitleProps) {
  return (
    <h2 id={id}>
      {children}
      {accent ? <span> {accent}.</span> : '.'}
    </h2>
  )
}
