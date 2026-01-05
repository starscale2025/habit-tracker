import React from 'react';
import './Header.css';

function Header({ currentMonth, currentYear, onMonthChange }) {
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    return (
        <header className="header">
            <div className="header-left">
                <div className="logo-section">
                    <h1 className="logo-title">
                        <span className="logo-icon">◆</span>
                        HABIT TRACKER
                    </h1>
                    <div className="month-selector">
                        <button
                            className="month-nav-btn"
                            onClick={() => onMonthChange(-1)}
                        >
                            ‹
                        </button>
                        <span className="current-month">{months[currentMonth]}</span>
                        <button
                            className="month-nav-btn"
                            onClick={() => onMonthChange(1)}
                        >
                            ›
                        </button>
                    </div>
                </div>
            </div>

            <div className="header-right">
                <div className="calendar-items">
                    <span className="calendar-label">CALENDAR ITEMS</span>
                    <div className="calendar-months">
                        <span className="calendar-month">Month</span>
                        <span className="calendar-year">{currentYear}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
