require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart-expense-tracker');
    console.log('MongoDB connected for seeding...');

    // Clear old data
    await User.deleteMany();
    await Transaction.deleteMany();
    await Budget.deleteMany();
    console.log('Database collections cleared successfully.');

    // 1. Create Default User
    const user = await User.create({
      name: 'Jane Doe',
      email: 'test@example.com',
      password: 'password123' // Will be automatically hashed by pre-save hooks
    });
    console.log(`Default User created: email: "test@example.com", password: "password123"`);

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonthNum = now.getMonth(); // 0-indexed

    // Format months string (YYYY-MM)
    const getMonthStr = (offset) => {
      const d = new Date(currentYear, currentMonthNum - offset, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    };

    const month0 = getMonthStr(0); // Current Month
    const month1 = getMonthStr(1); // Last Month
    const month2 = getMonthStr(2); // Two Months Ago

    console.log(`Seeding data for months: ${month2}, ${month1}, ${month0}`);

    // 2. Create Budgets for Current Month (month0)
    await Budget.insertMany([
      { userId: user._id, category: 'Food', limit: 300, month: month0 },
      { userId: user._id, category: 'Rent', limit: 1200, month: month0 },
      { userId: user._id, category: 'Shopping', limit: 150, month: month0 },
      { userId: user._id, category: 'Bills', limit: 200, month: month0 }
    ]);
    console.log('Sample budgets seeded.');

    // 3. Create Multi-Month Transactions (Incomes & Expenses)
    const transactions = [
      // --- TWO MONTHS AGO (month2) ---
      {
        userId: user._id,
        title: 'Monthly Salary',
        amount: 4000,
        type: 'income',
        category: 'Salary',
        date: new Date(currentYear, currentMonthNum - 2, 1),
        description: 'Primary salary deposit'
      },
      {
        userId: user._id,
        title: 'Apartment Rent',
        amount: 1200,
        type: 'expense',
        category: 'Rent',
        date: new Date(currentYear, currentMonthNum - 2, 3),
        description: 'Monthly rent'
      },
      {
        userId: user._id,
        title: 'Weekly Groceries',
        amount: 150,
        type: 'expense',
        category: 'Food',
        date: new Date(currentYear, currentMonthNum - 2, 5),
        description: 'Kroger items'
      },
      {
        userId: user._id,
        title: 'Electric Bill',
        amount: 110,
        type: 'expense',
        category: 'Bills',
        date: new Date(currentYear, currentMonthNum - 2, 10),
        description: 'Power company invoice'
      },
      {
        userId: user._id,
        title: 'New Headset',
        amount: 80,
        type: 'expense',
        category: 'Shopping',
        date: new Date(currentYear, currentMonthNum - 2, 15)
      },

      // --- LAST MONTH (month1) ---
      {
        userId: user._id,
        title: 'Monthly Salary',
        amount: 4000,
        type: 'income',
        category: 'Salary',
        date: new Date(currentYear, currentMonthNum - 1, 1),
        description: 'Primary salary deposit'
      },
      {
        userId: user._id,
        title: 'Freelance Design',
        amount: 600,
        type: 'income',
        category: 'Freelance',
        date: new Date(currentYear, currentMonthNum - 1, 12),
        description: 'Website header project'
      },
      {
        userId: user._id,
        title: 'Apartment Rent',
        amount: 1200,
        type: 'expense',
        category: 'Rent',
        date: new Date(currentYear, currentMonthNum - 1, 3)
      },
      {
        userId: user._id,
        title: 'Restaurant Outing',
        amount: 90,
        type: 'expense',
        category: 'Food',
        date: new Date(currentYear, currentMonthNum - 1, 8)
      },
      {
        userId: user._id,
        title: 'Online Clothes Shopping',
        amount: 140,
        type: 'expense',
        category: 'Shopping',
        date: new Date(currentYear, currentMonthNum - 1, 14)
      },
      {
        userId: user._id,
        title: 'Gas Bill',
        amount: 60,
        type: 'expense',
        category: 'Bills',
        date: new Date(currentYear, currentMonthNum - 1, 20)
      },
      {
        userId: user._id,
        title: 'Train Tickets',
        amount: 120,
        type: 'expense',
        category: 'Travel',
        date: new Date(currentYear, currentMonthNum - 1, 25),
        description: 'Weekend trip home'
      },

      // --- CURRENT MONTH (month0) ---
      {
        userId: user._id,
        title: 'Monthly Salary',
        amount: 4200,
        type: 'income',
        category: 'Salary',
        date: new Date(currentYear, currentMonthNum, 1),
        description: 'Primary salary deposit (increased)'
      },
      {
        userId: user._id,
        title: 'Apartment Rent',
        amount: 1200,
        type: 'expense',
        category: 'Rent',
        date: new Date(currentYear, currentMonthNum, 3)
      },
      {
        userId: user._id,
        title: 'Supermarket Groceries',
        amount: 180,
        type: 'expense',
        category: 'Food',
        date: new Date(currentYear, currentMonthNum, 4),
        description: 'Organic items and fruits'
      },
      {
        userId: user._id,
        title: 'Internet & WiFi',
        amount: 90,
        type: 'expense',
        category: 'Bills',
        date: new Date(currentYear, currentMonthNum, 7),
        description: 'Gigabit fiber connection'
      },
      {
        userId: user._id,
        title: 'Tech Store Purchase',
        amount: 175,
        type: 'expense',
        category: 'Shopping',
        date: new Date(currentYear, currentMonthNum, 10),
        description: 'Mechanical keyboard (WARNING: EXCEEDS $150 LIMIT)'
      },
      {
        userId: user._id,
        title: 'Coffee and Snacks',
        amount: 65,
        type: 'expense',
        category: 'Food',
        date: new Date(currentYear, currentMonthNum, 12),
        description: 'Starbucks (WARNING: TOTAL FOOD = 245, APPROACHES 80% OF $300 LIMIT)'
      }
    ];

    await Transaction.insertMany(transactions);
    console.log('Sample multi-month transactions seeded.');
    console.log('Database seeding successfully finished.');
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding process failed:', error.message);
    process.exit(1);
  }
};

seedData();
