function TablaTopPratos({ data }) {
  return (
    <div style={{
      background: '#1a1f2e',
      border: '1px solid #2d3748',
      borderRadius: '12px',
      padding: '24px'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff' }}>
          Top pratos 🏆
        </h2>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
          Mais vendidos este ano
        </p>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['#', 'Prato', 'Categoria', 'Vendas', 'Revenue'].map(col => (
              <th key={col} style={{
                textAlign: 'left', padding: '8px 12px',
                fontSize: '0.72rem', color: '#4b5563',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                borderBottom: '1px solid #2d3748'
              }}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(prato => (
            <tr key={prato.pos} style={{ borderBottom: '1px solid #1f2937' }}>
              <td style={{ padding: '14px 12px', color: '#4b5563', fontSize: '0.85rem' }}>
                {prato.pos === 1 ? '🥇' : prato.pos === 2 ? '🥈' : prato.pos === 3 ? '🥉' : prato.pos}
              </td>
              <td style={{ padding: '14px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.4rem' }}>{prato.emoji}</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: '500', color: '#e2e8f0' }}>
                    {prato.nome}
                  </span>
                </div>
              </td>
              <td style={{ padding: '14px 12px' }}>
                <span style={{
                  fontSize: '0.72rem', fontWeight: '600',
                  background: 'rgba(59,130,246,0.1)',
                  color: '#93c5fd',
                  border: '1px solid rgba(59,130,246,0.2)',
                  padding: '3px 10px', borderRadius: '6px'
                }}>
                  {prato.categoria}
                </span>
              </td>
              <td style={{ padding: '14px 12px', fontSize: '0.88rem', color: '#e2e8f0' }}>
                {prato.vendas.toLocaleString('pt-PT')}
              </td>
              <td style={{ padding: '14px 12px', fontSize: '0.88rem', color: '#10b981', fontWeight: '600' }}>
                {prato.revenue}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaTopPratos