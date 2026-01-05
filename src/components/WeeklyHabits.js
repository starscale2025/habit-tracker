import React from 'react';
import './WeeklyHabits.css';

function WeeklyHabits({ habits, completionData, onToggle, currentMonth, currentYear }) {
    const weeks = [1, 2, 3, 4, 5, 6];
    const weekColors = ['week-1', 'week-2', 'week-3', 'week-4', 'week-5', 'week-6'];

    const getWeekCompletion = (habitId, weekNum) => {
        return completionData.weeks?.[weekNum]?.[habitId] || false;
    };

    const calculateStats = (weekNum) => {
        const weekData = completionData.weeks?.[weekNum] || {};
        const completed = Object.values(weekData).filter(Boolean).length;
        const goal = habits.length;
        return {
            completed,
            goal,
            left: goal - completed,
            progress: goal > 0 ? Math.round((completed / goal) * 100) : 0
        };
    };

    return (
        <div className="card weekly-habits stagger-3">
            <div className="section-header">
                <h2 className="card-title">Weekly Habits</h2>
                <span className="habit-count">{habits.length} habits</span>
            </div>

            <div className="weekly-habits-container">
                <table className="habit-grid weekly-grid">
                    <thead>
                        <tr>
                            <th className="habit-label-cell">Habit</th>
                            <th className="goals-cell">Goals</th>
                            {weeks.map((week, idx) => (
                                <th key={week}>
                                    <span className={`week-header ${weekColors[idx]}`}>
                                        Week {week}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {habits.map((habit) => (
                            <tr key={habit.id} className="habit-row">
                                <td className="habit-name-cell">
                                    <div className="habit-info">
                                        <span
                                            className="habit-color"
                                            style={{ background: habit.color || 'var(--accent-purple)' }}
                                        />
                                        <span className="habit-name">{habit.name}</span>
                                    </div>
                                </td>
                                <td className="goals-value">{habit.goal}</td>
                                {weeks.map((week) => (
                                    <td key={week} className="checkbox-cell">
                                        <div
                                            className={`habit-checkbox ${getWeekCompletion(habit.id, week) ? 'checked' : ''}`}
                                            onClick={() => onToggle(habit.id, week)}
                                        />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="weekly-footer">
                <div className="footer-stats">
                    <div className="footer-stat-row">
                        <span className="footer-label">Completed</span>
                        {weeks.map((week, idx) => {
                            const stats = calculateStats(week);
                            return <span key={idx} className="footer-value">{stats.completed}</span>;
                        })}
                    </div>
                    <div className="footer-stat-row">
                        <span className="footer-label">Goal</span>
                        {weeks.map((week, idx) => {
                            const stats = calculateStats(week);
                            return <span key={idx} className="footer-value">{stats.goal}</span>;
                        })}
                    </div>
                    <div className="footer-stat-row">
                        <span className="footer-label">Left</span>
                        {weeks.map((week, idx) => {
                            const stats = calculateStats(week);
                            return <span key={idx} className="footer-value">{stats.left}</span>;
                        })}
                    </div>
                    <div className="footer-stat-row progress">
                        <span className="footer-label">Weekly Progress</span>
                        {weeks.map((week, idx) => {
                            const stats = calculateStats(week);
                            return (
                                <span key={idx} className="footer-value progress-value">
                                    {stats.progress}%
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WeeklyHabits;
