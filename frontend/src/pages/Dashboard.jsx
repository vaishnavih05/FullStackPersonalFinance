import React, { useState } from "react";
import { useFinance } from "../context/FinanceContext.jsx";

import Income from "./Income";
import Expenses from "./Expenses";
import Budget from "./Budget";
import Transactions from "./Transactions";
import Analytics from "./Analytics";

function Dashboard({ user, onLogout }) {
    const {
        transactions,
        totalIncome,
        totalExpenses,
        balance,
        loading
    } = useFinance();

    const [activePage, setActivePage] = useState("Dashboard");

    const navigation = [
        { name: "Dashboard", icon: "🏠" },
        { name: "Income", icon: "💰" },
        { name: "Expenses", icon: "💸" },
        { name: "Budget", icon: "📊" },
        { name: "Transactions", icon: "📝" },
        { name: "Analytics", icon: "📈" }
    ];

    const formatCurrency = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;

    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    const incomeCount = transactions.filter(
        item => item.type === "Income"
    ).length;

    const expenseCount = transactions.filter(
        item => item.type === "Expense"
    ).length;

    const renderPage = () => {
        switch (activePage) {
            case "Income":
                return <Income />;

            case "Expenses":
                return <Expenses />;

            case "Budget":
                return <Budget />;

            case "Transactions":
                return <Transactions />;

            case "Analytics":
                return <Analytics />;

            default:
                return (
                    <div className="page-content">

                        <div className="page-heading dashboard-heading">
                            <div>
                                <h1>Dashboard Overview</h1>
                                <p>
                                    Welcome back, {user.username}! Here's your
                                    financial overview.
                                </p>
                            </div>

                            <span className="dashboard-date">
                                📅 {new Date().toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                })}
                            </span>
                        </div>

                        {loading ? (
                            <div className="transactions loading-card">
                                Loading your financial data...
                            </div>
                        ) : (
                            <>
                                {/* Financial Summary Cards */}
                                <div className="dashboard dashboard-summary">

                                    <div className="card dashboard-card income">
                                        <div className="dashboard-card-top">
                                            <h3>Total Income</h3>
                                            <span className="dashboard-icon income-icon">
                                                ↗
                                            </span>
                                        </div>

                                        <h2>{formatCurrency(totalIncome)}</h2>
                                        <p>💰 Your total earnings</p>
                                    </div>

                                    <div className="card dashboard-card expense">
                                        <div className="dashboard-card-top">
                                            <h3>Total Expenses</h3>
                                            <span className="dashboard-icon expense-icon">
                                                ↘
                                            </span>
                                        </div>

                                        <h2>{formatCurrency(totalExpenses)}</h2>
                                        <p>💸 Your total spending</p>
                                    </div>

                                    <div className="card dashboard-card balance">
                                        <div className="dashboard-card-top">
                                            <h3>Available Balance</h3>
                                            <span className="dashboard-icon balance-icon">
                                                ₹
                                            </span>
                                        </div>

                                        <h2>{formatCurrency(balance)}</h2>
                                        <p>🏦 Your remaining balance</p>
                                    </div>

                                </div>

                                {/* Spending Alert */}
                                {totalExpenses > totalIncome && (
                                    <div className="spending-alert">
                                        <span className="spending-alert-icon">
                                            ⚠️
                                        </span>

                                        <div className="spending-alert-content">
                                            <h3>Spending Alert!</h3>
                                            <p>
                                                Your expenses have exceeded your income.
                                                Consider reviewing your spending.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Financial Summary */}
                                <div className="transactions dashboard-financial-summary">
                                    <div className="dashboard-section-heading">
                                        <div>
                                            <h2>Financial Summary</h2>
                                            <p>A quick look at your financial activity.</p>
                                        </div>
                                    </div>

                                    <div className="financial-summary-grid">

                                        <div className="financial-summary-item">
                                            <span className="summary-icon">📋</span>
                                            <div>
                                                <p>Total Transactions</p>
                                                <h2>{transactions.length}</h2>
                                            </div>
                                        </div>

                                        <div className="financial-summary-item">
                                            <span className="summary-icon">💰</span>
                                            <div>
                                                <p>Income Records</p>
                                                <h2>{incomeCount}</h2>
                                            </div>
                                        </div>

                                        <div className="financial-summary-item">
                                            <span className="summary-icon">💸</span>
                                            <div>
                                                <p>Expense Records</p>
                                                <h2>{expenseCount}</h2>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                {/* Recent Transactions */}
                                <div className="transactions dashboard-transactions">

                                    <div className="dashboard-section-heading">
                                        <div>
                                            <h2>Recent Transactions</h2>
                                            <p>Your latest income and expenses.</p>
                                        </div>

                                        <span className="transaction-count">
                                            {transactions.length} Records
                                        </span>
                                    </div>

                                    {recentTransactions.length === 0 ? (
                                        <div className="empty-state">
                                            <p>No transactions yet.</p>
                                            <span>
                                                Your income and expenses will appear here.
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="dashboard-transaction-list">

                                            <div className="dashboard-transaction-row transaction-table-heading">
                                                <span>Description</span>
                                                <span>Category</span>
                                                <span>Date</span>
                                                <span>Amount</span>
                                            </div>

                                            {recentTransactions.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="dashboard-transaction-row"
                                                >
                                                    <span className="dashboard-transaction-title">
                                                        {item.title}
                                                    </span>

                                                    <span className="dashboard-transaction-category">
                                                        {item.category}
                                                    </span>

                                                    <span className="dashboard-transaction-date">
                                                        {item.date}
                                                    </span>

                                                    <strong className={
                                                        item.type === "Income"
                                                            ? "dashboard-income-amount"
                                                            : "dashboard-expense-amount"
                                                    }>
                                                        {item.type === "Income" ? "+" : "-"}
                                                        {formatCurrency(item.amount)}
                                                    </strong>
                                                </div>
                                            ))}

                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                    </div>
                );
        }
    };

    return (
        <div className="app-container">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="sidebar-brand">
                    <h2 className="logo">FinanceFlow</h2>
                    <p>SMART PERSONAL FINANCE</p>
                </div>

                <p className="sidebar-menu-label">MAIN MENU</p>

                <nav>
                    {navigation.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActivePage(item.name)}
                            className={`sidebar-link ${
                                activePage === item.name ? "active" : ""
                            }`}
                        >
                            <span>{item.icon}</span>
                            {item.name}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <span>👤</span>
                        <p>{user.username}</p>
                    </div>

                    <button
                        onClick={onLogout}
                        className="logout-button"
                    >
                        ↪ Logout
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="main-content">
                {renderPage()}
            </main>

        </div>
    );
}

export default Dashboard;
