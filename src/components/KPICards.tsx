import './KPICards.css'

interface KPI {
  title: string
  value: string
  trend: number
  trendLabel: string
}

const kpis: KPI[] = [
  {
    title: 'Average Time to Activate',
    value: '2.4 days',
    trend: 12.5,
    trendLabel: 'vs last month'
  },
  {
    title: 'Merchant Conversion Rate',
    value: '87.3%',
    trend: 5.2,
    trendLabel: 'vs last month'
  },
  {
    title: 'Cost per Onboarded Merchant',
    value: '$142',
    trend: 8.7,
    trendLabel: 'vs last month'
  },
  {
    title: 'Exception Rate',
    value: '3.1%',
    trend: 15.3,
    trendLabel: 'vs last month'
  },
  {
    title: 'Early Attrition Rate',
    value: '4.8%',
    trend: 22.1,
    trendLabel: 'vs last month'
  },
  {
    title: 'New Merchant Revenue Velocity',
    value: '$12.4K',
    trend: 18.9,
    trendLabel: 'vs last month'
  }
]

export default function KPICards() {
  return (
    <div className="kpi-cards">
      {kpis.map((kpi, index) => (
        <div key={index} className="kpi-card">
          <div className="kpi-header">
            <h3 className="kpi-title">{kpi.title}</h3>
            <div className="kpi-trend positive">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
              <span>{kpi.trend}%</span>
            </div>
          </div>
          <div className="kpi-value">{kpi.value}</div>
          <div className="kpi-trend-label">{kpi.trendLabel}</div>
        </div>
      ))}
    </div>
  )
}

