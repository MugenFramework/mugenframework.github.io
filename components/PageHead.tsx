// Dark band that opens every page: title, outline watermark and the vermilion slash.
export function PageHead({ title, mark, children }: { title: string; mark: string; children?: React.ReactNode }) {
  return (
    <header className="dark-zone head">
      <span className="head__mark" aria-hidden="true">{mark}</span>
      <div className="head__in">
        <h1 className="head__title">{title}</h1>
        {children}
      </div>
    </header>
  )
}
