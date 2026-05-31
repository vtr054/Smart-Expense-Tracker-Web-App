import React from 'react';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

export default function StatCard({ title, value, type }) {
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  const getIcon = () => {
    switch (type) {
      case 'income':
        return (
          <div style={{ ...styles.iconBg, background: 'rgba(16, 185, 129, 0.1)', color: 'var(--income)' }}>
            <ArrowUpRight size={20} />
          </div>
        );
      case 'expense':
        return (
          <div style={{ ...styles.iconBg, background: 'rgba(244, 63, 94, 0.1)', color: 'var(--expense)' }}>
            <ArrowDownRight size={20} />
          </div>
        );
      default:
        return (
          <div style={{ ...styles.iconBg, background: 'rgba(139, 92, 246, 0.1)', color: 'var(--primary)' }}>
            <Activity size={20} />
          </div>
        );
    }
  };

  return (
    <div className={`glass-card stat-card ${type}`}>
      <div style={styles.cardContent}>
        <div>
          <div className="stat-title">{title}</div>
          <div className="stat-value">{formatCurrency(value)}</div>
        </div>
        {getIcon()}
      </div>
    </div>
  );
}

const styles = {
  cardContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  iconBg: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
