import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext.jsx";

function Budget() {
  const { budgets, addBudget, transactions } = useFinance();

  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: ""
  });

  const [saving, setSaving] = useState(false);

  // Categories with icons
  const categories = [
    { name: "Food", icon: "🍔" },
    { name: "Shopping", icon: "🛍️" },
    { name: "Transport", icon: "🚗" },
    { name: "Bills", icon: "🧾" },
    { name: "Education", icon: "📚" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Entertainment", icon: "🎬" },
    { name: "Groceries", icon: "🛒" },
    { name: "Rent", icon: "🏠" },
    { name: "Travel", icon: "✈️" },
    { name: "Personal Care", icon: "💅" },
    { name: "Other", icon: "✨" }
  ];

  const categoryIcons = Object.fromEntries(
    categories.map((category) => [
      category.name,
      category.icon
    ])
  );

  const selectedCategory = categories.find(
    (category) => category.name === form.category
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const getBudgetSpent = (budget) => {
    return transactions
      .filter((transaction) => {
        return (
          transaction.type === "Expense" &&
          transaction.category === budget.category &&
          transaction.date?.startsWith(budget.month)
        );
      })
      .reduce(
        (total, transaction) =>
          total + Number(transaction.amount || 0),
        0
      );
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  // Overall budget statistics
  const totalAllocated = budgets.reduce(
    (total, budget) => total + Number(budget.amount || 0),
    0
  );

  const totalSpent = budgets.reduce(
    (total, budget) => total + getBudgetSpent(budget),
    0
  );

  const totalRemaining = totalAllocated - totalSpent;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.category || !form.amount || !form.month) {
      alert("Please fill all fields.");
      return;
    }

    if (
      !Number.isSafeInteger(Number(form.amount)) ||
      Number(form.amount) < 1
    ) {
      alert("Please enter a valid budget amount in whole rupees.");
      return;
    }

    const alreadyExists = budgets.some(
      (budget) =>
        budget.category === form.category &&
        budget.month === form.month
    );

    if (alreadyExists) {
      alert("A budget for this category and month already exists.");
      return;
    }

    try {
      setSaving(true);

      await addBudget({
        category: form.category,
        amount: Number(form.amount),
        month: form.month
      });

      setForm({
        category: "",
        amount: "",
        month: ""
      });

      alert("Budget created successfully!");

    } catch (error) {
      alert(error.message || "Unable to create budget.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-content">

      {/* Page Heading */}
      <div className="page-heading">
        <h1>Budget Planner</h1>
        <p>
          Plan your spending, monitor your limits and achieve your
          financial goals.
        </p>
      </div>

      {/* Budget Overview */}
      <div className="budget-summary-grid">

        <div className="budget-overview-card">
          <div className="budget-overview-icon">🎯</div>
          <p>Total Allocated</p>
          <h2>{formatCurrency(totalAllocated)}</h2>
          <span>Across all budgets</span>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-icon">💸</div>
          <p>Total Spent</p>
          <h2>{formatCurrency(totalSpent)}</h2>
          <span>Your tracked spending</span>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-icon">💰</div>
          <p>Remaining Budget</p>
          <h2>{formatCurrency(totalRemaining)}</h2>
          <span>
            {totalRemaining < 0
              ? "Amount over allocated budgets"
              : "Available across your budgets"}
          </span>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-icon">📊</div>
          <p>Active Budgets</p>
          <h2>{budgets.length}</h2>
          <span>Created budget records</span>
        </div>

      </div>

      {/* Create Budget */}
      <div className="transactions budget-form-card">

        <div className="budget-section-heading">
          <div>
            <h2>✨ Create Monthly Budget</h2>
            <p>Set a spending limit for each category.</p>
          </div>

          <span className="form-badge">New Budget</span>
        </div>

        <form className="budget-form" onSubmit={handleSubmit}>

          {/* Category Selection */}
          <div className="form-group">

            <label htmlFor="budget-category">
              Select Category
            </label>

            <div className="category-select-wrapper">

              <select
                id="budget-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                disabled={saving}
                required
                className="category-select"
              >
                <option value="">Choose a budget category</option>

                {categories.map((category) => (
                  <option
                    key={category.name}
                    value={category.name}
                  >
                    {category.icon} {category.name}
                  </option>
                ))}

              </select>

            </div>

            {selectedCategory && (
              <div className="selected-category">
                <span>{selectedCategory.icon}</span>
                <span>{selectedCategory.name}</span>
                <span className="category-check">✓</span>
              </div>
            )}

          </div>

          {/* Budget Amount */}
          <div className="form-group">

            <label htmlFor="budget-amount">
              Monthly Budget Amount (₹)
            </label>

            <div className="amount-input">

              <span>₹</span>

              <input
                id="budget-amount"
                type="number"
                name="amount"
                placeholder="Type amount (e.g. 50000)"
                min="1"
                step="1"
                value={form.amount}
                onChange={handleChange}
                onWheel={(e) => e.currentTarget.blur()}
                disabled={saving}
                required
              />

            </div>

          </div>

          {/* Month */}
          <div className="form-group">

            <label htmlFor="budget-month">
              Select Month
            </label>

            <input
              id="budget-month"
              type="month"
              name="month"
              value={form.month}
              onChange={handleChange}
              disabled={saving}
              required
            />

          </div>

          <button
            type="submit"
            className="create-budget-btn"
            disabled={saving}
          >
            {saving ? "Saving Budget..." : "+ Create Budget"}
          </button>

        </form>

      </div>

      {/* Budget Records */}
      <div className="transactions budget-list-card">

        <div className="budget-section-heading">

          <div>
            <h2>📊 Your Budgets</h2>
            <p>
              Monitor your monthly category-wise spending.
            </p>
          </div>

          <span className="budget-count">
            {budgets.length} Budgets
          </span>

        </div>

        {budgets.length === 0 ? (

          <div className="empty-state">
            <h3>🎯 No budgets created yet</h3>
            <p>
              Create your first budget to start tracking your spending.
            </p>
          </div>

        ) : (

          <div className="budget-list">

            {budgets
              .slice()
              .sort((a, b) => b.month.localeCompare(a.month))
              .map((budget, index) => {

                const spent = getBudgetSpent(budget);
                const budgetAmount = Number(budget.amount || 0);
                const remaining = budgetAmount - spent;

                const percentage =
                  budgetAmount > 0
                    ? (spent / budgetAmount) * 100
                    : 0;

                const progressWidth = Math.min(percentage, 100);

                const status =
                  percentage >= 100
                    ? "exceeded"
                    : percentage >= 80
                    ? "warning"
                    : "safe";

                return (

                  <div
                    className="budget-record"
                    key={budget._id || budget.id || index}
                  >

                    {/* Category and Limit */}
                    <div className="budget-record-top">

                      <div className="budget-info">

                        <div className="budget-category-title">
                          <span className="budget-category-icon">
                            {categoryIcons[budget.category] || "✨"}
                          </span>

                          <div>
                            <h3>{budget.category}</h3>
                            <p>📅 {budget.month}</p>
                          </div>
                        </div>

                      </div>

                      <div className="budget-total">
                        <span>Monthly Limit</span>
                        <h3>{formatCurrency(budgetAmount)}</h3>
                      </div>

                    </div>

                    {/* Progress */}
                    <div className="budget-progress-info">
                      <span>Budget Usage</span>
                      <strong>{percentage.toFixed(1)}%</strong>
                    </div>

                    <div
                      className="budget-progress"
                      role="progressbar"
                      aria-valuenow={Math.min(percentage, 100)}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-label={`${budget.category} budget usage`}
                    >
                      <div
                        className={`progress-fill ${status}`}
                        style={{
                          width: `${progressWidth}%`
                        }}
                      />
                    </div>

                    {/* Amount Details */}
                    <div className="budget-amount-details">

                      <div>
                        <span>💸 Spent</span>
                        <strong className="spent-amount">
                          {formatCurrency(spent)}
                        </strong>
                      </div>

                      <div>
                        <span>💰 Remaining</span>

                        <strong
                          className={
                            remaining < 0
                              ? "negative-amount"
                              : "remaining-amount"
                          }
                        >
                          {formatCurrency(remaining)}
                        </strong>
                      </div>

                    </div>

                    {/* Budget Status */}
                    {remaining < 0 && (

                      <p className="budget-warning">
                        ⚠️ You exceeded your budget by{" "}
                        {formatCurrency(Math.abs(remaining))}.
                      </p>

                    )}

                    {remaining >= 0 && percentage >= 80 && (

                      <p className="budget-warning">
                        ⚠️ You are approaching your budget limit!
                      </p>

                    )}

                    {percentage < 80 && (

                      <p className="budget-safe">
                        ✅ Great! You are within your budget.
                      </p>

                    )}

                  </div>

                );
              })}

          </div>

        )}

      </div>

    </div>
  );
}

export default Budget;