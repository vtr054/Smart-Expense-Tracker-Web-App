const Transaction = require('../models/Transaction');

// @desc    Get all transactions for logged in user (with optional filters)
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const { category, type, sortBy, limit } = req.query;
    
    // Build query filter
    const query = { userId: req.user._id };
    
    if (category) query.category = category;
    if (type) query.type = type;

    // Build sort options
    let sortOption = { date: -1 }; // default: newest first
    if (sortBy === 'oldest') sortOption = { date: 1 };
    if (sortBy === 'amountDesc') sortOption = { amount: -1 };
    if (sortBy === 'amountAsc') sortOption = { amount: 1 };

    const transactions = await Transaction.find(query)
      .sort(sortOption)
      .limit(limit ? parseInt(limit) : 0);

    res.status(200).json({
      success: true,
      count: transactions.length,
      transactions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new transaction
// @route   POST /api/transactions
// @access  Private
const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    // Field validations
    if (!title || !amount || !type || !category) {
      return res.status(400).json({ success: false, message: 'Please provide title, amount, type, and category' });
    }

    if (amount <= 0) {
      return res.status(400).json({ success: false, message: 'Amount must be greater than zero' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ success: false, message: 'Type must be either income or expense' });
    }

    const transaction = await Transaction.create({
      userId: req.user._id,
      title,
      amount,
      type,
      category,
      date: date || new Date(),
      description
    });

    res.status(201).json({
      success: true,
      transaction
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update an existing transaction
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    // Verify ownership
    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this transaction' });
    }

    // Prepare fields to update
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (amount !== undefined) {
      if (amount <= 0) return res.status(400).json({ success: false, message: 'Amount must be greater than zero' });
      updateData.amount = amount;
    }
    if (type !== undefined) {
      if (!['income', 'expense'].includes(type)) {
        return res.status(400).json({ success: false, message: 'Type must be either income or expense' });
      }
      updateData.type = type;
    }
    if (category !== undefined) updateData.category = category;
    if (date !== undefined) updateData.date = date;
    if (description !== undefined) updateData.description = description;

    transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      transaction
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    // Verify ownership
    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this transaction' });
    }

    await transaction.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Transaction successfully removed'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction
};
