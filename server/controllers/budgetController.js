const Budget = require('../models/Budget');

// @desc    Get budgets for the logged in user
// @route   GET /api/budgets
// @access  Private
const getBudgets = async (req, res) => {
  try {
    const { month } = req.query; // YYYY-MM
    const query = { userId: req.user._id };
    
    if (month) {
      query.month = month;
    }

    const budgets = await Budget.find(query);
    res.status(200).json({
      success: true,
      count: budgets.length,
      budgets
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create or update a budget limit
// @route   POST /api/budgets
// @access  Private
const upsertBudget = async (req, res) => {
  try {
    const { category, limit, month } = req.body;

    if (!category || limit === undefined || !month) {
      return res.status(400).json({ success: false, message: 'Please provide category, limit, and month (YYYY-MM)' });
    }

    if (limit < 0) {
      return res.status(400).json({ success: false, message: 'Budget limit cannot be negative' });
    }

    // Find and update, or create if not exists
    const budget = await Budget.findOneAndUpdate(
      { userId: req.user._id, category, month },
      { limit },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      budget
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a budget
// @route   DELETE /api/budgets/:id
// @access  Private
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized to modify this budget' });
    }

    await budget.deleteOne();
    res.status(200).json({ success: true, message: 'Budget successfully removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getBudgets,
  upsertBudget,
  deleteBudget
};
