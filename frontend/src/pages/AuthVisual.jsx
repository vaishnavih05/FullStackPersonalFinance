import React from "react";

function AuthVisual() {
    return (
        <section className="auth-visual">
            <div className="visual-brand">
                <div className="brand-icon">✦</div>
                <span>FinanceFlow</span>
            </div>

            <div className="visual-content">
                <span className="visual-tag">SMARTER MONEY. BETTER FUTURE.</span>

                <h1>
                    Take control of
                    <br />
                    your <span>financial</span>
                    <br />
                    journey.
                </h1>

                <p>
                    Track your income, manage expenses, plan budgets
                    and make every rupee count.
                </p>

                <div className="finance-illustration">
                    <div className="chart-card">
                        <div className="chart-heading">
                            <span>Financial Growth</span>
                            <span className="chart-badge">↗ +24.8%</span>
                        </div>

                        <div className="chart-amount">₹ 85,450</div>

                        <svg viewBox="0 0 400 150" className="growth-chart">
                            <defs>
                                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#9b7bff" stopOpacity=".4" />
                                    <stop offset="100%" stopColor="#9b7bff" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            <path
                                d="M0 125 C45 115 50 90 95 100 S150 65 190 78 S250 35 285 55 S350 12 400 15 V150 H0 Z"
                                fill="url(#chartFill)"
                            />

                            <path
                                d="M0 125 C45 115 50 90 95 100 S150 65 190 78 S250 35 285 55 S350 12 400 15"
                                fill="none"
                                stroke="#a78bfa"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />

                            <circle cx="400" cy="15" r="6" fill="#c4b5fd" />
                        </svg>

                        <div className="chart-months">
                            <span>Jan</span>
                            <span>Feb</span>
                            <span>Mar</span>
                            <span>Apr</span>
                            <span>May</span>
                            <span>Jun</span>
                        </div>
                    </div>

                    <div className="floating-money money-one">
                        <span>↗</span>
                        Income
                        <strong>+₹12,500</strong>
                    </div>

                    <div className="floating-money money-two">
                        <span>◈</span>
                        Savings
                        <strong>₹32,800</strong>
                    </div>

                    <div className="floating-coin">₹</div>
                </div>

                <div className="visual-features">
                    <div>✓ Smart Expense Tracking</div>
                    <div>✓ Monthly Budget Planning</div>
                    <div>✓ Financial Insights</div>
                </div>
            </div>

            <div className="visual-bottom">
                Your money. Your goals. Your future.
            </div>
        </section>
    );
}

export default AuthVisual;