import React, { useState } from 'react';
import { AlertCircle, Plus, Sparkles, Trash } from 'lucide-react';
import { EXPENSE_CATEGORIES } from './TransactionForm';

export default function BudgetSummary({ budgets, onUpsertBudget, onDeleteBudget }) {
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [limit, setLimit] = useState('');
  const [error, setError] = useState('');

  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!limit || parseFloat(limit) < 0) {
      return setError('Please enter a valid budget limit');
    }

    const now = new Date();
    const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    onUpsertBudget({
      category,
      limit: parseFloat(limit),
      month: currentMonthStr
    });

    setLimit('');
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h3 style={styles.title}>Monthly Category Budgets</h3>

      {/* Quick Budget Set Form */}
      <form onSubmit={handleSubmit} style={styles.formInline}>
        <div style={{ flex: 1 }}>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.selectInline}
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <input
            type="number"
            min="0"
            step="1"
            className="form-input"
            placeholder="Limit ($)"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            style={styles.inputInline}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={styles.btnInline}>
          <Plus size={16} />
          <span>Set</span>
        </button>
      </form>
      {error && <div style={{ color: 'var(--expense)', fontSize: '0.85rem' }}>{error}</div>}

      {/* Progress Bars */}
      <div style={styles.progressContainer}>
        {budgets.length === 0 ? (
          <div style={styles.emptyState}>No budgets defined for this month yet.</div>
        ) : (
          budgets.map((b) => {
            const percentage = Math.min(b.percentage, 100);
            
            // Define bar fill colors
            let barColor = 'var(--primary)';
            if (b.spent > b.limit) barColor = 'var(--expense)';
            else if (b.spent >= b.limit * 0.8) barColor = '#f59e0b'; // Amber warning

            return (
              <div key={b._id || b.category} style={styles.progressItem}>
                <div style={styles.progressHeader}>
                  <div style={styles.categoryTitleGroup}>
                    <span style={styles.categoryName}>{b.category}</span>
                    <button
                      onClick={() => onDeleteBudget(b._id)}
                      style={styles.deleteBtn}
                      title="Remove budget"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                  <span style={styles.amounts}>
                    {formatCurrency(b.spent)} / <strong>{formatCurrency(b.limit)}</strong>
                  </span>
                </div>

                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${percentage}%`,
                      background: barColor,
                      boxShadow: `0 0 8px ${barColor}`
                    }}
                  />
                </div>

                {/* Warning thresholds */}
                {b.spent > b.limit ? (
                  <div className="alert-danger">
                    <AlertCircle size={14} />
                    <span>Over budget by {formatCurrency(b.spent - b.limit)}!</span>
                  </div>
                ) : b.spent >= b.limit * 0.8 ? (
                  <div className="alert-warning">
                    <AlertCircle size={14} />
                    <span>80%+ Limit reached. Control spending!</span>
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const styles = {
  title: {
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  formInline: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center'
  },
  selectInline: {
    padding: '8px 12px',
    fontSize: '0.85rem'
  },
  inputInline: {
    padding: '8px 12px',
    fontSize: '0.85rem'
  },
  btnInline: {
    padding: '8px 14px',
    fontSize: '0.85rem'
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  progressItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  categoryTitleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  categoryName: {
    fontWeight: '500',
    fontSize: '0.95rem'
  },
  deleteBtn: {
    color: 'var(--text-muted)',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
    borderRadius: '4px',
    transition: 'var(--transition-fast)'
  },
  amounts: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)'
  },
  emptyState: {
    textAlign: 'center',
    padding: '20px',
    color: 'var(--text-muted)',
    fontSize: '0.85rem'
  }
};
export { styles as budgetSummaryStyles };
// Quick clean overrides
styles.deleteBtn[':hover'] = {
  color: 'var(--expense)',
  background: 'rgba(244, 63, 94, 0.1)'
};
