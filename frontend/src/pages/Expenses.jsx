import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext.jsx";

function Expenses() {
  const { transactions, addTransaction, totalExpenses } = useFinance();

  const [form, setForm] = useState({
    description: "",
    customDescription: "",
    category: "",
    amount: "",
    date: ""
  });

  const [saving, setSaving] = useState(false);

  // Expense descriptions with icons
  const descriptions = [
    { name: "Groceries", icon: "🛒" },
    { name: "Food", icon: "🍔" },
    { name: "Shopping", icon: "🛍️" },
    { name: "Education", icon: "📚" },
    { name: "Transport", icon: "🚗" },
    { name: "Bills", icon: "🧾" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Entertainment", icon: "🎬" },
    { name: "Travel", icon: "✈️" },
    { name: "Rent", icon: "🏠" },
    { name: "Personal Care", icon: "💅" },
    { name: "Other", icon: "✨" }
  ];

  // Expense categories with icons
  const categories = [
    { name: "Food", icon: "🍔" },
    { name: "Shopping", icon: "🛍️" },
    { name: "Education", icon: "📚" },
    { name: "Transport", icon: "🚗" },
    { name: "Bills", icon: "🧾" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Entertainment", icon: "🎬" },
    { name: "Travel", icon: "✈️" },
    { name: "Rent", icon: "🏠" },
    { name: "Personal Care", icon: "💅" },
    { name: "Other", icon: "✨" }
  ];

  const categoryIcons = {
    Food: "🍔",
    Shopping: "🛍️",
    Education: "📚",
    Transport: "🚗",
    Bills: "🧾",
    Healthcare: "🏥",
    Entertainment: "🎬",
    Travel: "✈️",
    Rent: "🏠",
    "Personal Care": "💅",
    Other: "✨"
  };

  const selectedDescription = descriptions.find(
    (item) => item.name === form.description
  );

  const expenseTransactions = transactions
    .filter((item) => item.type === "Expense")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalDescription =
      form.description === "Other"
        ? form.customDescription.trim()
        : form.description;

    if (
      !finalDescription ||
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
        title: finalDescription,
        category: form.category,
        amount: Number(form.amount),
        date: form.date,
        type: "Expense"
      });

      setForm({
        description: "",
        customDescription: "",
        category: "",
        amount: "",
        date: ""
      });

      alert("Expense added successfully!");

    } catch (error) {
      alert(error.message || "Unable to add expense.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-content">

      {/* Page Heading */}
      <div className="page-heading">
        <h1>Expense Management</h1>
        <p>
          Monitor your spending and keep your finances under control.
        </p>
      </div>

      {/* Expense Summary */}
      <div className="expense-summary">

        <div>
          <p>Total Expenses</p>

          <h2>{formatCurrency(totalExpenses)}</h2>

          <span>Your total spending</span>
        </div>

        <div className="expense-icon">
          ↘
        </div>

      </div>

      {/* Add Expense Form */}
      <div className="expense-form-card">

        <div className="income-form-heading">

          <div>
            <h2>Add New Expense</h2>
            <p>Record and organize your spending details.</p>
          </div>

          <span className="expense-form-badge">
            Expense Entry
          </span>

        </div>

        <form className="income-form" onSubmit={handleSubmit}>

          {/* Expense Description */}
          <div className="form-group">

            <label>Expense Description</label>

            <div className="category-select-wrapper">

              <select
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                disabled={saving}
                className="category-select"
              >

                <option value="">Select Description</option>

                {descriptions.map((description) => (

                  <option
                    key={description.name}
                    value={description.name}
                  >
                    {description.icon} {description.name}
                  </option>

                ))}

              </select>

            </div>

            {selectedDescription && (

              <div className="selected-category">
                <span>{selectedDescription.icon}</span>
                <span>{selectedDescription.name}</span>
              </div>

            )}

          </div>

          {/* Custom Description */}
          {form.description === "Other" && (

            <div className="form-group custom-source-field">

              <label>Custom Description</label>

              <input
                type="text"
                name="customDescription"
                placeholder="Enter expense description"
                value={form.customDescription}
                onChange={handleChange}
                required
                disabled={saving}
              />

            </div>

          )}

          {/* Expense Category */}
          <div className="form-group">

            <label>Expense Category</label>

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

          {/* Amount */}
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

          {/* Expense Date */}
          <div className="form-group">

            <label>Expense Date</label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              disabled={saving}
            />

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="add-expense-btn"
            disabled={saving}
          >
            {saving ? "Adding Expense..." : "+ Add Expense"}
          </button>

        </form>

      </div>

      {/* Expense History */}
      <div className="expense-history">

        <div className="expense-history-heading">

          <div>
            <h2>Expense History</h2>
            <p>Review and track your recorded expenses.</p>
          </div>

          <span className="transaction-count">
            {expenseTransactions.length} Records
          </span>

        </div>

        {expenseTransactions.length === 0 ? (

          <div className="empty-state">

            <h3>No expense records yet</h3>

            <p>
              Your expense entries will appear here.
            </p>

          </div>

        ) : (

          <div className="income-history-list">

            <div className="income-table-heading">
              <span>Description</span>
              <span>Category</span>
              <span>Date</span>
              <span>Amount</span>
            </div>

            {expenseTransactions.map((item, index) => {

              const descriptionIcon =
                descriptions.find(
                  (description) =>
                    description.name === item.title
                )?.icon || "💸";

              return (

                <div
                  className="expense-record"
                  key={item._id || item.id || index}
                >

                  <strong>
                    {descriptionIcon}{" "}
                    {item.title || item.description || "Expense"}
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

                  <strong className="dashboard-expense-amount">
                    -{formatCurrency(item.amount)}
                  </strong>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </div>
  );
}

export default Expenses;