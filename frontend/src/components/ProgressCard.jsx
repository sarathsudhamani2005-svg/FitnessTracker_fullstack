export default function ProgressCard({ title, value, detail, tone = 'primary' }) {
  return (
    <article className={`metric-card ${tone}`}>
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <span className="metric-badge">{tone}</span>
      </div>
      <h3>{value}</h3>
      <p>{detail}</p>
    </article>
  )
}
