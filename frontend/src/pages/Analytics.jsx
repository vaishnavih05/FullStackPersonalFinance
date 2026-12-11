import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import { useFinance } from "../context/FinanceContext";

function Analytics() {
  const {
    transactions,
    totalIncome,
    totalExpenses,
    balance,
    loading
  } = useFinance();

  const COLORS = [
    "#7657e8",
    "#22a67a",
    "#f59e0b",
    "#ef647c",
    "#4299e1",
    "#9b59b6",
    "#16a6a1",
    "#ed8936",
    "#718096",
    "#d66ba0"
  ];

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  // Last six months
  const monthlyData = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`;

    const monthName = date.toLocaleString("en-IN", {
      month: "short"
    });

    const income = transactions
      .filter(
        (item) =>
          item.type === "Income" &&
          item.date?.startsWith(monthKey)
      )
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const expense = transactions
      .filter(
        (item) =>
          item.type === "Expense" &&
          item.date?.startsWith(monthKey)
      )
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    monthlyData.push({
      month: monthName,
      Income: income,
      Expenses: expense
    });
  }

  // Expense category breakdown
  const categoryTotals = {};

  transactions
    .filter((item) => item.type === "Expense")
    .forEach((item) => {
      const category = item.category || "Other";

      categoryTotals[category] =
        (categoryTotals[category] || 0) +
        Number(item.amount || 0);
    });

  const expenseData = Object.entries(categoryTotals)
    .map(([name, value]) => ({
      name,
      value
    }))
    .sort((a, b) => b.value - a.value);

  const totalCategoryExpenses = expenseData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="analytics-tooltip">
          <strong>{label}</strong>

          {payload.map((item) => (
            <p key={item.name}>
              {item.name}: {formatCurrency(item.value)}
            </p>
          ))}
        </div>
      );
    }

    return null;
  };

  if (loading) {
    return (
      <div className="page-content">
        <div className="page-heading">
          <h1>Financial Analytics</h1>
          <p>Understand your financial performance.</p>
        </div>

        <div className="transactions empty-state">
          Loading your financial analytics...
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">

      <div className="page-heading">
        <h1>Financial Analytics</h1>
        <p>Visualize your income, expenses and spending patterns.</p>
      </div>

      {/* Summary Cards */}
      <div className="analytics-summary">

        <div className="analytics-card analytics-income">
          <div className="analytics-card-icon">↗</div>
          <div>
            <span>Total Income</span>
            <h2>{formatCurrency(totalIncome)}</h2>
          </div>
        </div>

        <div className="analytics-card analytics-expense">
          <div className="analytics-card-icon">↘</div>
          <div>
            <span>Total Expenses</span>
            <h2>{formatCurrency(totalExpenses)}</h2>
          </div>
        </div>

        <div className="analytics-card analytics-balance">
          <div className="analytics-card-icon">₹</div>
          <div>
            <span>Current Balance</span>
            <h2>{formatCurrency(balance)}</h2>
          </div>
        </div>

      </div>

      {/* Monthly Chart */}
      <div className="transactions analytics-chart-card">

        <div className="analytics-section-heading">
          <div>
            <h2>Income vs Expenses</h2>
            <p>Your financial activity over the last six months.</p>
          </div>
          <span className="analytics-badge">6 Months</span>
        </div>

        {transactions.length === 0 ? (
          <div className="empty-state">
            No transaction data available yet.
          </div>
        ) : (
          <div className="analytics-chart">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={monthlyData}
                margin={{
                  top: 15,
                  right: 15,
                  left: 10,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e9eaf2"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#737991", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#737991", fontSize: 12 }}
                  tickFormatter={(value) =>
                    value >= 1000
                      ? `₹${(value / 1000).toFixed(0)}k`
                      : `₹${value}`
                  }
                />

                <Tooltip content={<CustomTooltip />} />

                <Legend />

                <Bar
                  dataKey="Income"
                  fill="#20b486"
                  radius={[6, 6, 0, 0]}
                  barSize={25}
                />

                <Bar
                  dataKey="Expenses"
                  fill="#ed647c"
                  radius={[6, 6, 0, 0]}
                  barSize={25}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>

      {/* Expense Breakdown */}
      <div className="transactions analytics-chart-card">

        <div className="analytics-section-heading">
          <div>
            <h2>Expense Breakdown</h2>
            <p>Understand where your money is being spent.</p>
          </div>
          <span className="analytics-badge">By Category</span>
        </div>

        {expenseData.length === 0 ? (

          <div className="empty-state">
            No expense data available yet.
          </div>

        ) : (

          <div className="analytics-breakdown">

            <div className="analytics-pie-chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={expenseData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {expenseData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="analytics-category-list">

              {expenseData.map((item, index) => {
                const percentage =
                  totalCategoryExpenses > 0
                    ? (item.value / totalCategoryExpenses) * 100
                    : 0;

                return (
                  <div
                    className="analytics-category-item"
                    key={item.name}
                  >

                    <div className="analytics-category-top">

                      <div className="analytics-category-name">
                        <span
                          className="category-color-dot"
                          style={{
                            backgroundColor:
                              COLORS[index % COLORS.length]
                          }}
                        />
                        <strong>{item.name}</strong>
                      </div>

                      <strong>{formatCurrency(item.value)}</strong>

                    </div>

                    <div className="analytics-category-progress">
                      <div
                        style={{
                          width: `${percentage}%`,
                          backgroundColor:
                            COLORS[index % COLORS.length]
                        }}
                      />
                    </div>

                    <span className="analytics-percentage">
                      {percentage.toFixed(1)}% of total expenses
                    </span>

                  </div>
                );
              })}

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default Analytics;