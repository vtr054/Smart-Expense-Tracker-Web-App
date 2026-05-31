const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');

// @desc    Get dashboard aggregated summary analytics
// @route   GET /api/dashboard
// @access  Private
const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Overall Income vs Expense Total Statistics
    const stats = await Transaction.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    let totalIncome = 0;
    let totalExpenses = 0;

    stats.forEach(item => {
      if (item._id === 'income') totalIncome = item.total;
      if (item._id === 'expense') totalExpenses = item.total;
    });

    const balance = totalIncome - totalExpenses;

    // 2. Category-wise Expense breakdown
    const categoryBreakdown = await Transaction.aggregate([
      { $match: { userId, type: 'expense' } },
      {
        $group: {
          _id: '$category',
          value: { $sum: '$amount' }
        }
      },
      { $sort: { value: -1 } }
    ]);

    const formattedCategoryBreakdown = categoryBreakdown.map(item => ({
      name: item._id,
      value: Math.round(item.value * 100) / 100
    }));

    // 3. Monthly Trends (Income vs Expense month-on-month)
    const monthlyAggregate = await Transaction.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: {
            month: { $dateToString: { format: '%Y-%m', date: '$date' } },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.month': 1 } }
    ]);

    // Format monthly aggregate into [{ month: '2026-05', income: 1000, expense: 500 }]
    const trendMap = {};
    monthlyAggregate.forEach(item => {
      const month = item._id.month;
      const type = item._id.type;
      const total = Math.round(item.total * 100) / 100;

      if (!trendMap[month]) {
        trendMap[month] = { month, income: 0, expense: 0 };
      }

      if (type === 'income') trendMap[month].income = total;
      if (type === 'expense') trendMap[month].expense = total;
    });

    const monthlyTrend = Object.values(trendMap).sort((a, b) => a.month.localeCompare(b.month));

    // 4. Budget Status tracking (for the current month)
    const now = new Date();
    const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // Get current month's budgets
    const budgets = await Budget.find({ userId, month: currentMonthStr });

    // Get current month's expenses grouped by category
    const currentMonthExpenses = await Transaction.aggregate([
      {
        $match: {
          userId,
          type: 'expense',
          date: { $gte: startOfMonth, $lte: endOfMonth }
        }
      },
      {
        $group: {
          _id: '$category',
          spent: { $sum: '$amount' }
        }
      }
    ]);

    const spentMap = {};
    currentMonthExpenses.forEach(item => {
      spentMap[item._id] = item.spent;
    });

    const budgetStatus = budgets.map(b => {
      const spent = spentMap[b.category] || 0;
      return {
        _id: b._id,
        category: b.category,
        limit: b.limit,
        spent: Math.round(spent * 100) / 100,
        percentage: b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0
      };
    });

    // 5. Recent transactions (Limit to 5)
    const recentTransactions = await Transaction.find({ userId })
      .sort({ date: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      summary: {
        totalIncome: Math.round(totalIncome * 100) / 100,
        totalExpenses: Math.round(totalExpenses * 100) / 100,
        balance: Math.round(balance * 100) / 100,
        categoryBreakdown: formattedCategoryBreakdown,
        monthlyTrend,
        budgetStatus,
        recentTransactions
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardSummary
};
