import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function GraficoVentas({ data }) {
  return (
    <div style={{
      background: '#1a1f2e',
      border: '1px solid #2d3748',
      borderRadius: '12px',
      padding: '24px'
    }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: '600', color: '#fff' }}>
          Vendas mensais por prato 📈
        </h2>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
          Unidades vendidas por mês em 2024
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
          <XAxis dataKey="mes" stroke="#4b5563" fontSize={12} />
          <YAxis stroke="#4b5563" fontSize={12} />
          <Tooltip
            contentStyle={{
              background: '#1a1f2e',
              border: '1px solid #2d3748',
              borderRadius: '8px',
              color: '#e2e8f0'
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="pastelNata" name="Pastel de Nata" stroke="#3b82f6" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="bacalhau" name="Bacalhau" stroke="#10b981" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="francesinha" name="Francesinha" stroke="#8b5cf6" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="caldo" name="Caldo Verde" stroke="#f59e0b" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default GraficoVentas