# Dashboard de Gastronomia Portuguesa 🍽️

Dashboard interactivo de analytics para um restaurante de gastronomia portuguesa, construído com React e Recharts. Apresenta KPIs em tempo real, gráfico de vendas mensais, ranking de pratos e distribuição de clientes por cidade.

## Funcionalidades

- 📊 4 KPI cards com variação vs mês anterior
- 📈 Gráfico de linhas com vendas mensais dos 4 pratos principais
- 🏆 Tabela de top 6 pratos mais vendidos com revenue
- 📍 Distribuição de clientes por cidade com barras de progresso
- 🔄 Botão de actualização com timestamp em tempo real

## Pratos incluídos

| Prato | Categoria | Emoji |
|-------|-----------|-------|
| Pastel de Nata | Sobremesa | 🥐 |
| Bacalhau à Brás | Prato principal | 🐟 |
| Francesinha | Prato principal | 🥪 |
| Caldo Verde | Sopa | 🥣 |
| Bifanas | Lanche | 🥩 |
| Arroz de Marisco | Prato principal | 🦐 |

## Tecnologias

- **React 18** — componentes, hooks, estado
- **Vite** — bundler moderno para desenvolvimento rápido
- **Recharts** — gráficos interactivos com componentes React

## Conceitos React aplicados

| Conceito | Uso |
|----------|-----|
| Componentes | KpiCard, GraficoVentas, TablaTopPratos, ClientesCidade |
| Props | Passar dados do Dashboard para cada componente |
| useState | Guardar e actualizar a hora de actualização |
| map() | Renderizar lista de KPIs e pratos dinamicamente |
| Spread operator | Passar props de forma limpa `{...kpi}` |

## Estrutura

dashboard-react/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx         # Componente principal
│   │   ├── KpiCard.jsx           # Card de KPI
│   │   ├── GraficoVentas.jsx     # Gráfico de linhas
│   │   ├── TablaTopPratos.jsx    # Tabela de ranking
│   │   └── ClientesCidade.jsx    # Barras por cidade
│   ├── data.js                   # Dados estáticos
│   ├── App.jsx                   # Entrada da app
│   └── index.css                 # Estilos base
└── README.md

## Como executar

```bash
npm install
npm run dev
```

Abrir em: http://localhost:5173

## Autor

**Santiago Herrera Tafur**
Ingeniero de Sistemas | Máster en Big Data — Universidad Europea de Madrid
[LinkedIn](https://www.linkedin.com/in/santiago-herrera-tafur-463887161) · [GitHub](https://github.com/santyherrera12)