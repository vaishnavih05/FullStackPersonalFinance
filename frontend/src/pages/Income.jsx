import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext.jsx";

function Income() {
  const { transactions, addTransaction, totalIncome } = useFinance();

  const [form, setForm] = useState({
    source: "",
    customSource: "",
    category: "",
    amount: "",
    date: ""
  });

  const [saving, setSaving] = useState(false);

  // Income sources and their icons
  const sources = [
    { name: "Monthly Salary", icon: "💼", category: "Salary" },
    { name: "Part-time Job", icon: "🧑‍💻", category: "Salary" },
    { name: "Bonus", icon: "🎁", category: "Salary" },
    { name: "Business Profit", icon: "🏢", category: "Business" },
    { name: "Freelance Project", icon: "💻", category: "Freelance" },
    { name: "Content Creation", icon: "🎨", category: "Freelance" },
    { name: "Stock Market Returns", icon: "📈", category: "Investment" },
    { name: "Mutual Fund Returns", icon: "📊", category: "Investment" },
    { name: "Rental Income", icon: "🏠", category: "Other" },
    { name: "Interest Income", icon: "🏦", category: "Investment" },
    { name: "Scholarship", icon: "🎓", category: "Other" },
    { name: "Gift Received", icon: "🎀", category: "Other" },
    { name: "Other", icon: "✨", category: "Other" }
  ];

  const categories = [
    { name: "Salary", icon: "💼" },
    { name: "Business", icon: "🏢" },
    { name: "Freelance", icon: "💻" },
    { name: "Investment", icon: "📈" },
    { name: "Other", icon: "✨" }
  ];

  const categoryIcons = {
    Salary: "💼",
    Business: "🏢",
    Freelance: "💻",
    Investment: "📈",
    Other: "✨"
  };

  const selectedSource = sources.find(
    (source) => source.name === form.source
  );

  const incomeTransactions = transactions
    .filter((item) => item.type === "Income")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "source") {
      const selected = sources.find(
        (source) => source.name === value
      );

      setForm((prev) => ({
        ...prev,
        source: value,
        category: selected ? selected.category : ""
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalSource =
      form.source === "Other"
        ? form.customSource.trim()
        : form.source;

    if (
      !finalSource ||
      !form.category ||
      !form.amount ||
      !form.date
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (
      !Number.isSafeInteger(Number(form.amount)) ||
      Number(form.amount) < 1
    ) {
      alert("Please enter a valid amount in whole rupees.");
      return;
    }

    try {
      setSaving(true);

      await addTransaction({
        title: finalSource,
        category: form.category,
        amount: Number(form.amount),
        date: form.date,
        type: "Income"
      });

      setForm({
        source: "",
        customSource: "",
        category: "",
        amount: "",
        date: ""
      });

      alert("Income added successfully!");

    } catch (error) {
      alert(error.message || "Unable to add income.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-content">

      <div className="page-heading">
        <h1>Income Management</h1>
        <p>Track your earnings and manage your income efficiently.</p>
      </div>

      {/* Income Summary */}
      <div className="income-summary">
        <div>
          <p>Total Income</p>
          <h2>{formatCurrency(totalIncome)}</h2>
          <span>Your total earnings</span>
        </div>

        <div className="income-icon">
          ↗
        </div>
      </div>

      {/* Add Income Form */}
      <div className="income-form-card">

        <div className="income-form-heading">
          <div>
            <h2>Add New Income</h2>
            <p>Enter the details of your earnings.</p>
          </div>

          <span className="form-badge">Income Entry</span>
        </div>

        <form className="income-form" onSubmit={handleSubmit}>

          {/* Income Source */}
          <div className="form-group">
            <label>Income Source</label>

            <div className="category-select-wrapper">
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                required
                disabled={saving}
                className="category-select"
              >
                <option value="">Select Income Source</option>

                {sources.map((source) => (
                  <option key={source.name} value={source.name}>
                    {source.icon} {source.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedSource && (
              <div className="selected-category">
                <span>{selectedSource.icon}</span>
                <span>{selectedSource.name}</span>
              </div>
            )}
          </div>

          {/* Custom Source */}
          {form.source === "Other" && (
            <div className="form-group custom-source-field">
              <label>Custom Income Source</label>

              <input
                type="text"
                name="customSource"
                placeholder="Enter your income source"
                value={form.customSource}
                onChange={handleChange}
                required
                disabled={saving}
              />
            </div>
          )}

          {/* Income Category */}
          <div className="form-group">
            <label>Income Category</label>

            <div className="category-select-wrapper">
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                disabled={saving}
                className="category-select"
              >
                <option value="">Select Category</option>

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

            {form.category && (
              <div className="selected-category">
                <span>{categoryIcons[form.category]}</span>
                <span>{form.category}</span>
                <span className="category-check">✓</span>
              </div>
            )}
          </div>

          {/* Amount - Direct Typing */}
          <div className="form-group">
            <label>Amount (₹)</label>

            <div className="amount-input">
              <span>₹</span>

              <input
                type="number"
                name="amount"
                placeholder="Type amount (e.g. 50000)"
                min="1"
                step="1"
                value={form.amount}
                onChange={handleChange}
                onWheel={(e) => e.currentTarget.blur()}
                required
                disabled={saving}
              />
            </div>
          </div>

          {/* Income Date */}
          <div className="form-group">
            <label>Income Date</label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              disabled={saving}
            />
          </div>

          <button
            type="submit"
            className="add-income-btn"
            disabled={saving}
          >
            {saving ? "Adding Income..." : "+ Add Income"}
          </button>

        </form>
      </div>

      {/* Income History */}
      <div className="income-history">

        <div className="income-history-heading">
          <div>
            <h2>Income History</h2>
            <p>Your previously recorded earnings.</p>
          </div>

          <span className="transaction-count">
            {incomeTransactions.length} Records
          </span>
        </div>

        {incomeTransactions.length === 0 ? (

          <div className="empty-state">
            <h3>No income records yet</h3>
            <p>Your income entries will appear here.</p>
          </div>

        ) : (

          <div className="income-history-list">

            <div className="income-table-heading">
              <span>Income Source</span>
              <span>Category</span>
              <span>Date</span>
              <span>Amount</span>
            </div>

            {incomeTransactions.map((item, index) => (

              <div
                className="income-record"
                key={item._id || item.id || index}
              >
                <strong>
                  {sources.find(
                    (source) => source.name === item.title
                  )?.icon || "💰"}{" "}
                  {item.title || item.source || "Income"}
                </strong>

                <span className="history-category">
                  {categoryIcons[item.category] || "✨"}{" "}
                  {item.category}
                </span>

                <span>
                  {item.date
                    ? new Date(
                        item.date + "T00:00:00"
                      ).toLocaleDateString("en-IN")
                    : "—"}
                </span>

                <strong className="dashboard-income-amount">
                  +{formatCurrency(item.amount)}
                </strong>
              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Income;