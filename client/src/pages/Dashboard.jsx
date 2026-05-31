import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import StatCard from '../components/StatCard';
import AnalyticsCharts from '../components/AnalyticsCharts';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import BudgetSummary from '../components/BudgetSummary';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    categoryBreakdown: [],
    monthlyTrend: [],
    budgetStatus: [],
    recentTransactions: []
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Consolidated data fetch
  const fetchDashboardData = async () => {
    try {
      const [summaryRes, transactionsRes] = await Promise.all([
        api.get('/dashboard'),
        api.get('/transactions')
      ]);

      if (summaryRes.success) {
        setSummary(summaryRes.summary);
      }
      
      if (transactionsRes.success) {
        setTransactions(transactionsRes.transactions);
      }
      setError('');
    } catch (err) {
      console.error('Failed to load dashboard statistics:', err.message);
      setError('Could not update financial statistics. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Form Submit Handler (Create/Update Mode)
  const handleTransactionSubmit = async (formData) => {
    try {
      let res;
      if (editingTransaction) {
        // Update mode
        res = await api.put(`/transactions/${editingTransaction._id}`, formData);
        setEditingTransaction(null);
      } else {
        // Create mode
        res = await api.post('/transactions', formData);
      }

      if (res.success) {
        fetchDashboardData(); // Refresh all stats & graphs
      }
    } catch (err) {
      setError(err.message || 'Failed to submit transaction');
    }
  };

  // Delete Transaction Handler
  const handleTransactionDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        const res = await api.delete(`/transactions/${id}`);
        if (res.success) {
          fetchDashboardData();
        }
      } catch (err) {
        setError(err.message || 'Failed to delete transaction');
      }
    }
  };

  // Upsert Budget Handler
  const handleBudgetUpsert = async (budgetData) => {
    try {
      const res = await api.post('/budgets', budgetData);
      if (res.success) {
        fetchDashboardData();
      }
    } catch (err) {
      setError(err.message || 'Failed to update budget limit');
    }
  };

  // Delete Budget Handler
  const handleBudgetDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this category budget?')) {
      try {
        const res = await api.delete(`/budgets/${id}`);
        if (res.success) {
          fetchDashboardData();
        }
      } catch (err) {
        setError(err.message || 'Failed to remove budget');
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 70px)', color: 'var(--text-secondary)' }}>
        Loading your wallet...
      </div>
    );
  }

  return (
    <main className="container" style={{ padding: '30px 24px' }}>
      {error && (
        <div style={styles.errorBanner}>
          <span>{error}</span>
          <button onClick={() => setError('')} style={styles.errorClose}>×</button>
        </div>
      )}

      {/* 1. Stat Cards Row */}
      <section className="stat-card-grid">
        <StatCard title="Net Balance" value={summary.balance} type="primary" />
        <StatCard title="Total Income" value={summary.totalIncome} type="income" />
        <StatCard title="Total Expenses" value={summary.totalExpenses} type="expense" />
      </section>

      {/* 2. Visual Charts Row */}
      <section>
        <AnalyticsCharts 
          categoryData={summary.categoryBreakdown} 
          trendData={summary.monthlyTrend} 
        />
      </section>

      {/* 3. CRUD & budget layout row */}
      <div className="dashboard-grid">
        {/* Left Column - Transactions List */}
        <section className="col-8">
          <TransactionList
            transactions={transactions}
            onEdit={(t) => setEditingTransaction(t)}
            onDelete={handleTransactionDelete}
          />
        </section>

        {/* Right Column - Entry Form & Budgets summary */}
        <section className="col-4" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <TransactionForm
            onSubmit={handleTransactionSubmit}
            editingTransaction={editingTransaction}
            onCancelEdit={() => setEditingTransaction(null)}
          />

          <BudgetSummary
            budgets={summary.budgetStatus}
            onUpsertBudget={handleBudgetUpsert}
            onDeleteBudget={handleBudgetDelete}
          />
        </section>
      </div>
    </main>
  );
}

const styles = {
  errorBanner: {
    background: 'rgba(244, 63, 94, 0.15)',
    border: '1px solid rgba(244, 63, 94, 0.3)',
    color: '#fda4af',
    padding: '12px 18px',
    borderRadius: 'var(--radius-md)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    fontSize: '0.95rem'
  },
  errorClose: {
    cursor: 'pointer',
    fontSize: '1.25rem',
    opacity: 0.8,
    lineHeight: 1
  }
};
