export default function SectionHeading({ eyebrow, title, subtitle, number }) {
  return <div className="section-heading">
    <div className="section-index"><span>{number}</span><i /></div>
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </div>
}