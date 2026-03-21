type StatusBadgeProps = {
  label: string
  tone: 'neutral' | 'success' | 'error' | 'muted' | 'idle'
  value: string
}

export function StatusBadge({ label, tone, value }: StatusBadgeProps) {
  return (
    <div className={`status-badge status-badge--${tone}`}>
      <span className="status-badge__label">{label}</span>
      <strong className="status-badge__value">{value}</strong>
    </div>
  )
}
