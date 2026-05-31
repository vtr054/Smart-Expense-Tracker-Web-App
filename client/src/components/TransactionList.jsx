import React, { useState } from 'react';
import { Edit2, Trash2, Calendar, Tag, Filter, SortAsc } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from './TransactionForm';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Format currency helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(val);
  };

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Filtering transactions locally
  const filteredTransactions = transactions.filter((t) => {
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchesType && matchesCategory;
  });

  // Sorting transactions locally
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amountDesc') return b.amount - a.amount;
    if (sortBy === 'amountAsc') return a.amount - b.amount;
    return 0;
  });

  // Dynamically load category options based on type filter
  const getCategoryOptions = () => {
    if (typeFilter === 'expense') return EXPENSE_CATEGORIES;
    if (typeFilter === 'income') return INCOME_CATEGORIES;
    return [...new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])];
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      {/* Filters and sorting header */}
      <div style={styles.filterSection}>
        <div style={styles.filterGroup}>
          <div style={styles.filterItem}>
            <Filter size={14} color="var(--text-secondary)" />
            <select
              style={styles.select}
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCategoryFilter('all'); // reset category filter
              }}
            >
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expense Only</option>
            </select>
          </div>

          <div style={styles.filterItem}>
            <Tag size={14} color="var(--text-secondary)" />
            <select
              style={styles.select}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              {getCategoryOptions().map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={styles.filterItem}>
          <SortAsc size={14} color="var(--text-secondary)" />
          <select
            style={styles.select}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="amountDesc">Highest Amount</option>
            <option value="amountAsc">Lowest Amount</option>
          </select>
        </div>
      </div>

      {/* Transaction List */}
      <div className="list-wrapper" style={{ flex: 1 }}>
        {sortedTransactions.length === 0 ? (
          <div style={styles.emptyState}>No transactions matched the criteria</div>
        ) : (
          sortedTransactions.map((t) => (
            <div key={t._id} className="list-item">
              <div className="list-info">
                <span className="list-title">{t.title}</span>
                <div className="list-meta">
                  <span className={`badge badge-${t.type}`}>{t.category}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={12} />
                    {formatDate(t.date)}
                  </span>
                </div>
                {t.description && <p style={styles.descriptionText}>{t.description}</p>}
              </div>

              <div style={styles.rightSection}>
                <span className={`list-amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </span>
                
                <div style={styles.actions}>
                  <button
                    onClick={() => onEdit(t)}
                    style={{ ...styles.actionBtn, color: 'var(--text-secondary)' }}
                    className="btn-icon"
                    title="Edit transaction"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => onDelete(t._id)}
                    style={{ ...styles.actionBtn, color: 'var(--expense)' }}
                    className="btn-icon"
                    title="Delete transaction"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  filterSection: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid var(--border-color)'
  },
  filterGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  filterItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid var(--border-color)',
    padding: '6px 12px',
    borderRadius: 'var(--radius-sm)'
  },
  select: {
    fontSize: '0.85rem',
    cursor: 'pointer',
    color: 'var(--text-primary)'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px 20px',
    color: 'var(--text-muted)',
    fontSize: '0.95rem'
  },
  descriptionText: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginTop: '4px',
    fontStyle: 'italic'
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  actions: {
    display: 'flex',
    gap: '4px'
  },
  actionBtn: {
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px',
    borderRadius: '4px',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--border-color)'
  }
};
