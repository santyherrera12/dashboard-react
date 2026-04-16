function ClientesCidade({ data }) {
  const total = data.reduce((sum, c) => sum + c.clientes, 0)

  return (
    <div style={{
      background: '#1a1f2e',
      border: '1px solid #2d3748',
      borderRadius: '12px',
      padding: '24px'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff' }}>
          Clientes por cidade 📍
        </h2>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
          Distribuição geográfica
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {data.map(cidade => {
          const pct = Math.round((cidade.clientes / total) * 100)
          return (
            <div key={cidade.cidade}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: '500' }}>
                  {cidade.cidade}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                  {cidade.clientes.toLocaleString('pt-PT')} · {pct}%
                </span>
              </div>
              <div style={{ background: '#2d3748', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                <div style={{
                  width: `${pct}%`,
                  height: '100%',
                  background: cidade.cor,
                  borderRadius: '4px',
                  transition: 'width 0.6s ease'
                }} />
              </div>
            </div>
          )
        })}
      </div>

      <div style={{
        marginTop: '20px', paddingTop: '16px',
        borderTop: '1px solid #2d3748',
        display: 'flex', justifyContent: 'space-between'
      }}>
        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Total de clientes</span>
        <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#fff' }}>
          {total.toLocaleString('pt-PT')}
        </span>
      </div>
    </div>
  )
}

export default ClientesCidade