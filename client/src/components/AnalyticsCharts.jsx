import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as ChartTooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';

const CHART_COLORS = [
  '#8b5cf6', // Violet
  '#d946ef', // Magenta
  '#10b981', // Emerald
  '#3b82f6', // Blue
  '#f59e0b', // Amber
  '#06b6d4', // Cyan
  '#f43f5e', // Rose
  '#ec4899'  // Pink
];

export default function AnalyticsCharts({ categoryData, trendData }) {
  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Custom tooltips to fit our dark glassmorphic design theme
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={styles.tooltipContainer}>
          {label && <p style={styles.tooltipLabel}>{label}</p>}
          {payload.map((p, idx) => (
            <p key={idx} style={{ color: p.color || p.fill, fontSize: '0.85rem', margin: '4px 0' }}>
              {p.name}: <strong>{formatCurrency(p.value)}</strong>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={styles.container}>
      {/* 1. Category Expense Breakout (Donut) */}
      <div className="glass-card" style={styles.chartCard}>
        <h3 style={styles.chartTitle}>Spending by Category</h3>
        <div style={styles.chartWrapper}>
          {categoryData.length === 0 ? (
            <div style={styles.emptyState}>No expense data available</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <ChartTooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '11px', color: 'var(--text-secondary)' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* 2. Monthly Trend (Area Chart) */}
      <div className="glass-card" style={{ ...styles.chartCard, flex: 1.5 }}>
        <h3 style={styles.chartTitle}>Cash Flow History</h3>
        <div style={styles.chartWrapper}>
          {trendData.length === 0 ? (
            <div style={styles.emptyState}>No transaction history available</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--income)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--income)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--expense)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--expense)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false} 
                />
                <YAxis 
                  stroke="var(--text-muted)" 
                  fontSize={11} 
                  tickLine={false}
                  tickFormatter={formatCurrency}
                />
                <ChartTooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="top" 
                  height={36}
                  iconType="rect"
                  iconSize={10}
                  wrapperStyle={{ fontSize: '11px' }}
                />
                <Area 
                  type="monotone" 
                  name="Income" 
                  dataKey="income" 
                  stroke="var(--income)" 
                  fillOpacity={1} 
                  fill="url(#colorIncome)" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  name="Expense" 
                  dataKey="expense" 
                  stroke="var(--expense)" 
                  fillOpacity={1} 
                  fill="url(#colorExpense)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
    marginBottom: '24px'
  },
  chartCard: {
    flex: 1,
    minWidth: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  chartTitle: {
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  chartWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '260px'
  },
  emptyState: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    textAlign: 'center'
  },
  tooltipContainer: {
    background: 'rgba(15, 17, 26, 0.9)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '10px 14px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
    backdropFilter: 'blur(8px)'
  },
  tooltipLabel: {
    fontWeight: '600',
    fontSize: '0.85rem',
    marginBottom: '6px',
    color: 'var(--text-primary)'
  }
};
export { CHART_COLORS };
