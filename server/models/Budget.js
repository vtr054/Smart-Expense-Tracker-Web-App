const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      trim: true
    },
    limit: {
      type: Number,
      required: [true, 'Please specify budget limit'],
      min: [0, 'Limit cannot be negative']
    },
    month: {
      type: String,
      required: [true, 'Please specify the budget month (YYYY-MM)'],
      match: [/^\d{4}-\d{2}$/, 'Please use the YYYY-MM format']
    }
  },
  {
    timestamps: true
  }
);

// Ensure a user can only have one budget per category per month
BudgetSchema.index({ userId: 1, category: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('Budget', BudgetSchema);
