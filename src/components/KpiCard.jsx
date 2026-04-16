function KpiCard({ icon, label, value, change, up }) {
  return (
    <div style={{
      background: '#1a1f2e',
      border: '1px solid #2d3748',
      borderRadius: '12px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'border-color 0.2s'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {label}
        </span>
        <span style={{ fontSize: '1.6rem' }}>{icon}</span>
      </div>

      <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', letterSpacing: '-1px' }}>
        {value}
      </div>

      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '4px',
        fontSize: '0.78rem', fontWeight: '600',
        color: up ? '#10b981' : '#ef4444'
      }}>
        <span>{up ? '↑' : '↓'}</span>
        <span>{change} vs mês anterior</span>
      </div>
    </div>
  )
}

export default KpiCard