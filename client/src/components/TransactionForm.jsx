import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit2, X } from 'lucide-react';

const EXPENSE_CATEGORIES = ['Food', 'Rent', 'Shopping', 'Entertainment', 'Bills', 'Travel', 'Education', 'Others'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Gifts', 'Others'];

export default function TransactionForm({ onSubmit, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  // Update form fields when editing a transaction
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount);
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDate(new Date(editingTransaction.date).toISOString().split('T')[0]);
      setDescription(editingTransaction.description || '');
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  // Adjust categories when type changes
  useEffect(() => {
    if (!editingTransaction) {
      setCategory(type === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
    }
  }, [type, editingTransaction]);

  const resetForm = () => {
    setTitle('');
    setAmount('');
    setType('expense');
    setCategory(EXPENSE_CATEGORIES[0]);
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!title.trim()) return setError('Title is required');
    if (!amount || parseFloat(amount) <= 0) return setError('Amount must be positive');
    if (!category) return setError('Category is required');
    if (!date) return setError('Date is required');

    const transactionData = {
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date,
      description: description.trim()
    };

    onSubmit(transactionData);
    resetForm();
  };

  return (
    <div className="glass-card">
      <div style={styles.header}>
        <h3 style={styles.title}>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h3>
        {editingTransaction && (
          <button type="button" onClick={onCancelEdit} style={styles.closeBtn} className="btn-icon">
            <X size={16} />
          </button>
        )}
      </div>

      {error && <div style={styles.errorAlert}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Walmart Grocery"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div style={styles.twoColumn}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Amount ($)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              className="form-input"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={!!editingTransaction}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        <div style={styles.twoColumn}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {type === 'expense'
                ? EXPENSE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))
                : INCOME_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
            </select>
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description (Optional)</label>
          <textarea
            className="form-input"
            rows="2"
            placeholder="Add a comment..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ resize: 'none' }}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
          {editingTransaction ? <Edit2 size={16} /> : <PlusCircle size={16} />}
          <span>{editingTransaction ? 'Update Log' : 'Add Entry'}</span>
        </button>
      </form>
    </div>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  title: {
    fontSize: '1.2rem',
    fontWeight: '600'
  },
  closeBtn: {
    color: 'var(--text-secondary)',
    cursor: 'pointer'
  },
  twoColumn: {
    display: 'flex',
    gap: '16px'
  },
  errorAlert: {
    background: 'rgba(244, 63, 94, 0.1)',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    color: 'var(--expense)',
    padding: '12px',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '16px',
    fontSize: '0.9rem'
  }
};
export { EXPENSE_CATEGORIES, INCOME_CATEGORIES };
