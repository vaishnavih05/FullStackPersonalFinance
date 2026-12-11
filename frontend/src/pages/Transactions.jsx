import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext";

function Transactions() {
  const { transactions, loading } = useFinance();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  // Category icons
  const categoryIcons = {
    Salary: "💼",
    Business: "🏢",
    Freelance: "💻",
    Investment: "📈",
    Food: "🍔",
    Shopping: "🛍️",
    Education: "📚",
    Transport: "🚗",
    Bills: "🧾",
    Healthcare: "🏥",
    Entertainment: "🎬",
    Groceries: "🛒",
    Rent: "🏠",
    Travel: "✈️",
    "Personal Care": "💅",
    Other: "✨"
  };

  // Overall financial statistics
  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  const totalExpenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  const balance = totalIncome - totalExpenses;

  // Search and filter
  const filteredTransactions = transactions
    .filter((item) => {
      const title = String(item.title || "").toLowerCase();
      const category = String(item.category || "").toLowerCase();
      const searchValue = search.toLowerCase();

      const matchesSearch =
        title.includes(searchValue) ||
        category.includes(searchValue);

      const matchesFilter =
        filter === "All" || item.type === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const filterOptions = [
    { name: "All", label: "All Transactions", icon: "📋" },
    { name: "Income", label: "Income Only", icon: "↗" },
    { name: "Expense", label: "Expenses Only", icon: "↘" }
  ];

  return (
    <div className="page-content">

      {/* Page Heading */}
      <div className="page-heading">
        <h1>Transactions</h1>
        <p>
          Explore your financial activity and keep track of every rupee.
        </p>
      </div>

      {/* Financial Summary Cards */}
      <div className="transaction-summary-grid">

        <div className="transaction-summary-card">
          <div className="transaction-summary-top">
            <span>Total Income</span>
            <div className="transaction-summary-icon income-summary-icon">
              ↗
            </div>
          </div>

          <h2 className="transaction-income-amount">
            {formatCurrency(totalIncome)}
          </h2>

          <p>💚 Money received</p>
        </div>

        <div className="transaction-summary-card">
          <div className="transaction-summary-top">
            <span>Total Expenses</span>
            <div className="transaction-summary-icon expense-summary-icon">
              ↘
            </div>
          </div>

          <h2 className="transaction-expense-amount">
            {formatCurrency(totalExpenses)}
          </h2>

          <p>❤️ Money spent</p>
        </div>

        <div className="transaction-summary-card">
          <div className="transaction-summary-top">
            <span>Net Balance</span>
            <div className="transaction-summary-icon balance-summary-icon">
              💰
            </div>
          </div>

          <h2 className={balance >= 0 ? "transaction-income-amount" : "transaction-expense-amount"}>
            {formatCurrency(balance)}
          </h2>

          <p>
            {balance >= 0
              ? "✨ Your remaining balance"
              : "⚠️ Spending exceeds income"}
          </p>
        </div>

        <div className="transaction-summary-card">
          <div className="transaction-summary-top">
            <span>Total Records</span>
            <div className="transaction-summary-icon records-summary-icon">
              📊
            </div>
          </div>

          <h2>{transactions.length}</h2>

          <p>📋 Recorded transactions</p>
        </div>

      </div>

      {/* Transaction History */}
      <div className="transactions transaction-page-card">

        <div className="transaction-page-heading">
          <div>
            <h2>Transaction History</h2>
            <p>All your income and expenses in one place.</p>
          </div>

          <span className="transaction-count">
            {filteredTransactions.length} Records
          </span>
        </div>

        {/* Search */}
        <div className="transaction-controls">

          <div className="transaction-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search by title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="transaction-clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

        </div>

        {/* Filter Buttons */}
        <div className="transaction-filter-tabs">

          {filterOptions.map((option) => (

            <button
              key={option.name}
              type="button"
              className={`transaction-filter-btn ${
                filter === option.name ? "active" : ""
              }`}
              onClick={() => setFilter(option.name)}
            >
              <span>{option.icon}</span>
              {option.label}
            </button>

          ))}

        </div>

        {/* Transaction Results */}
        {loading ? (

          <div className="empty-state">
            <h3>Loading transactions...</h3>
            <p>Please wait while your financial records load.</p>
          </div>

        ) : filteredTransactions.length === 0 ? (

          <div className="empty-state">
            <h3>🔍 No transactions found</h3>
            <p>
              Try changing your search or selecting another filter.
            </p>
          </div>

        ) : (

          <div className="transaction-table-wrapper">

            <div className="transaction-header">
              <span>Description</span>
              <span>Category</span>
              <span>Date</span>
              <span>Amount</span>
            </div>

            <div className="transaction-list">

              {filteredTransactions.map((item, index) => {

                const categoryIcon =
                  categoryIcons[item.category] || "✨";

                const isIncome = item.type === "Income";

                return (

                  <div
                    className="income-record transaction-record"
                    key={item._id || item.id || index}
                  >

                    {/* Description */}
                    <div className="transaction-description">

                      <div
                        className={`transaction-type-icon ${
                          isIncome ? "income-type" : "expense-type"
                        }`}
                      >
                        {isIncome ? "↗" : "↘"}
                      </div>

                      <div>
                        <strong>
                          {item.title ||
                            item.description ||
                            item.category ||
                            "Transaction"}
                        </strong>

                        <small>
                          {isIncome ? "Income received" : "Expense recorded"}
                        </small>
                      </div>

                    </div>

                    {/* Category */}
                    <span className="transaction-category">
                      {categoryIcon} {item.category || "Other"}
                    </span>

                    {/* Date */}
                    <span className="transaction-date">
                      {item.date
                        ? new Date(item.date).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            timeZone: "UTC"
                          })
                        : "—"}
                    </span>

                    {/* Amount */}
                    <strong
                      className={
                        isIncome
                          ? "transaction-income-amount"
                          : "transaction-expense-amount"
                      }
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(item.amount)}
                    </strong>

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

export default Transactions;