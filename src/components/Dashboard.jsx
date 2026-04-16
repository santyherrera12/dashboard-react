import { useState } from 'react'
import KpiCard from './KpiCard'
import GraficoVentas from './GraficoVentas'
import TablaTopPratos from './TablaTopPratos'
import ClientesCidade from './ClientesCidade'
import { kpis, vendasMensuais, topPratos, clientesPorCidade } from '../data'

function Dashboard() {
  const [ultimaActualizacion, setUltimaActualizacion] = useState(
    new Date().toLocaleTimeString('pt-PT')
  )

  function actualizar() {
    setUltimaActualizacion(new Date().toLocaleTimeString('pt-PT'))
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>

      {/* HEADER */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: '32px', flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <span style={{ fontSize: '2rem' }}>🍽️</span>
            <h1 style={{ fontSize: '1.6rem', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px' }}>
              Sabores de Portugal
            </h1>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#4b5563' }}>
            Dashboard de gastronomia · Actualizado às {ultimaActualizacion}
          </p>
        </div>
        <button
          onClick={actualizar}
          style={{
            background: '#3b82f6', color: '#fff', border: 'none',
            borderRadius: '8px', padding: '10px 20px',
            fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={e => e.target.style.background = '#2563eb'}
          onMouseOut={e => e.target.style.background = '#3b82f6'}
        >
          🔄 Actualizar
        </button>
      </div>

      {/* KPIs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {kpis.map(kpi => (
          <KpiCard key={kpi.id} {...kpi} />
        ))}
      </div>

      {/* GRÁFICO */}
      <div style={{ marginBottom: '24px' }}>
        <GraficoVentas data={vendasMensuais} />
      </div>

      {/* TABLA + CIUDADES */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '24px'
      }}>
        <TablaTopPratos data={topPratos} />
        <ClientesCidade data={clientesPorCidade} />
      </div>

    </div>
  )
}

export default Dashboard