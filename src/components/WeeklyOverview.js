import React from 'react';
import './WeeklyOverview.css';

function WeeklyOverview({ habits, completionData, currentMonth, currentYear }) {
    const daysOfWeek = ['M', 'Tu', 'W', 'Th', 'F', 'Sa', 'Su'];

    // Get weeks in the month
    const getWeeksInMonth = () => {
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const weeks = [];
        let currentWeek = [];

        // Start from the first Monday
        const startOffset = (firstDay.getDay() + 6) % 7;

        for (let w = 0; w < 5; w++) {
            currentWeek = [];
            for (let d = 0; d < 7; d++) {
                const date = w * 7 + d + 1 - startOffset;
                if (date >= 1 && date <= lastDay.getDate()) {
                    currentWeek.push(date);
                } else {
                    currentWeek.push(null);
                }
            }
            if (currentWeek.some(d => d !== null)) {
                weeks.push(currentWeek);
            }
        }
        return weeks;
    };

    const weeks = getWeeksInMonth();
    const weekColors = ['week-1', 'week-2', 'week-3', 'week-4', 'week-5'];

    const calculateWeekStats = (weekIndex) => {
        const week = weeks[weekIndex];
        const validDays = week.filter(d => d !== null).length;
        const completed = week.reduce((sum, day) => {
            if (day === null) return sum;
            return sum + (completionData[day]?.count || 0);
        }, 0);
        const goal = validDays * habits.length;
        return {
            completed,
            goal,
            left: goal - completed,
            progress: goal > 0 ? Math.round((completed / goal) * 100) : 0
        };
    };

    return (
        <div className="card weekly-overview stagger-1">
            <div className="section-header">
                <h2 className="card-title">Weekly Overview</h2>
            </div>

            <div className="weeks-container">
                <table className="habit-grid">
                    <thead>
                        <tr>
                            <th className="label-cell"></th>
                            {weeks.map((week, idx) => (
                                <th key={idx} colSpan={7}>
                                    <span className={`week-header ${weekColors[idx]}`}>
                                        Week {idx + 1}
                                    </span>
                                </th>
                            ))}
                        </tr>
                        <tr>
                            <th className="label-cell"></th>
                            {weeks.map((week, wIdx) => (
                                daysOfWeek.map((day, dIdx) => (
                                    <th key={`${wIdx}-${dIdx}`} className="day-header">
                                        {day}
                                    </th>
                                ))
                            ))}
                        </tr>
                        <tr className="date-row">
                            <th className="label-cell"></th>
                            {weeks.map((week, wIdx) => (
                                week.map((date, dIdx) => (
                                    <th key={`date-${wIdx}-${dIdx}`} className="date-cell">
                                        {date || ''}
                                    </th>
                                ))
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {habits.map((habit, hIdx) => (
                            <tr key={hIdx} className="habit-row">
                                <td className="habit-name">{habit.name}</td>
                                {weeks.map((week, wIdx) => (
                                    week.map((date, dIdx) => (
                                        <td key={`${wIdx}-${dIdx}`}>
                                            {date && (
                                                <div
                                                    className={`habit-checkbox ${completionData[date]?.[habit.id] ? 'checked' : ''}`}
                                                    onClick={() => { }}
                                                />
                                            )}
                                        </td>
                                    ))
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="stats-grid">
                {weeks.map((week, idx) => {
                    const stats = calculateWeekStats(idx);
                    return (
                        <div key={idx} className="week-stats">
                            <div className="stat-row">
                                <span className="stat-label">Completed</span>
                                <span className="stat-value">{stats.completed}</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Goal</span>
                                <span className="stat-value">{stats.goal}</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Left</span>
                                <span className="stat-value">{stats.left}</span>
                            </div>
                            <div className="stat-row progress-row">
                                <span className="stat-label">Progress</span>
                                <span className="stat-value progress-value">{stats.progress}%</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default WeeklyOverview;
