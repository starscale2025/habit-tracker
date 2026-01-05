import React from 'react';
import './DailyHabits.css';

function DailyHabits({ habits, completionData, onToggle, currentMonth, currentYear }) {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    // Split days into weeks for visual organization
    const weeks = [1, 2, 3, 4, 5];
    const weekColors = ['week-1', 'week-2', 'week-3', 'week-4', 'week-5'];

    return (
        <div className="card daily-habits stagger-2">
            <div className="section-header">
                <h2 className="card-title">Daily Habits</h2>
                <span className="habit-count">{habits.length} habits</span>
            </div>

            <div className="habits-table-container">
                <table className="habit-grid daily-grid">
                    <thead>
                        <tr className="week-labels">
                            <th className="habit-label-cell">Habit</th>
                            <th className="goals-cell">Goals</th>
                            {weeks.map((week, idx) => (
                                <th
                                    key={week}
                                    colSpan={7}
                                    className="week-label-cell"
                                >
                                    <span className={`week-header ${weekColors[idx]}`}>
                                        Week {week}
                                    </span>
                                </th>
                            ))}
                        </tr>
                        <tr className="day-numbers">
                            <th></th>
                            <th></th>
                            {days.map(day => (
                                <th key={day} className="day-number">
                                    {day}
                                </th>
                            ))}
                            {/* Fill remaining cells if days < 35 */}
                            {Array.from({ length: 35 - daysInMonth }, (_, i) => (
                                <th key={`empty-${i}`} className="day-number empty"></th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {habits.map((habit, hIdx) => {
                            return (
                                <tr key={habit.id} className="habit-row">
                                    <td className="habit-name-cell">
                                        <div className="habit-info">
                                            <span
                                                className="habit-color"
                                                style={{ background: habit.color || 'var(--accent-cyan)' }}
                                            />
                                            <span className="habit-name">{habit.name}</span>
                                        </div>
                                    </td>
                                    <td className="goals-value">{habit.goal}</td>
                                    {days.map(day => (
                                        <td key={day} className="checkbox-cell">
                                            <div
                                                className={`habit-checkbox ${completionData[day]?.[habit.id] ? 'checked' : ''}`}
                                                onClick={() => onToggle(habit.id, day)}
                                            />
                                        </td>
                                    ))}
                                    {Array.from({ length: 35 - daysInMonth }, (_, i) => (
                                        <td key={`empty-${i}`} className="checkbox-cell empty"></td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="habits-footer">
                <div className="footer-stats">
                    <div className="footer-stat">
                        <span className="footer-label">Completed</span>
                        <div className="footer-values">
                            {weeks.map((week, idx) => {
                                const weekStart = (week - 1) * 7 + 1;
                                const weekEnd = Math.min(week * 7, daysInMonth);
                                const weekDays = Array.from(
                                    { length: weekEnd - weekStart + 1 },
                                    (_, i) => weekStart + i
                                );
                                const completed = weekDays.reduce((sum, day) => {
                                    return sum + Object.values(completionData[day] || {}).filter(Boolean).length;
                                }, 0);
                                return (
                                    <span key={idx} className="footer-value">{completed}</span>
                                );
                            })}
                        </div>
                    </div>
                    <div className="footer-stat">
                        <span className="footer-label">Goal</span>
                        <div className="footer-values">
                            {weeks.map((week, idx) => {
                                const weekStart = (week - 1) * 7 + 1;
                                const weekEnd = Math.min(week * 7, daysInMonth);
                                const weekDays = weekEnd - weekStart + 1;
                                return (
                                    <span key={idx} className="footer-value">{weekDays * habits.length}</span>
                                );
                            })}
                        </div>
                    </div>
                    <div className="footer-stat">
                        <span className="footer-label">Left</span>
                        <div className="footer-values">
                            {weeks.map((week, idx) => {
                                const weekStart = (week - 1) * 7 + 1;
                                const weekEnd = Math.min(week * 7, daysInMonth);
                                const weekDays = Array.from(
                                    { length: weekEnd - weekStart + 1 },
                                    (_, i) => weekStart + i
                                );
                                const completed = weekDays.reduce((sum, day) => {
                                    return sum + Object.values(completionData[day] || {}).filter(Boolean).length;
                                }, 0);
                                const total = weekDays.length * habits.length;
                                return (
                                    <span key={idx} className="footer-value">{total - completed}</span>
                                );
                            })}
                        </div>
                    </div>
                    <div className="footer-stat progress">
                        <span className="footer-label">Weekly Progress</span>
                        <div className="footer-values">
                            {weeks.map((week, idx) => {
                                const weekStart = (week - 1) * 7 + 1;
                                const weekEnd = Math.min(week * 7, daysInMonth);
                                const weekDays = Array.from(
                                    { length: weekEnd - weekStart + 1 },
                                    (_, i) => weekStart + i
                                );
                                const completed = weekDays.reduce((sum, day) => {
                                    return sum + Object.values(completionData[day] || {}).filter(Boolean).length;
                                }, 0);
                                const total = weekDays.length * habits.length;
                                const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                                return (
                                    <span key={idx} className="footer-value progress-value">{progress}%</span>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DailyHabits;
