import React from 'react';
import './ProgressSidebar.css';

function ProgressSidebar({ dailyHabits, weeklyHabits, completionData }) {
    // Calculate overall progress
    const totalDays = Object.keys(completionData).filter(k => k !== 'weeks').length;
    const totalCompleted = Object.entries(completionData)
        .filter(([k]) => k !== 'weeks')
        .reduce((sum, [_, dayData]) => {
            return sum + Object.values(dayData || {}).filter(Boolean).length;
        }, 0);
    const totalPossible = totalDays * dailyHabits.length;
    const overallProgress = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

    // Get top habits by completion
    const getHabitProgress = (habits, isWeekly = false) => {
        return habits.map(habit => {
            let completed = 0;
            if (isWeekly) {
                completed = Object.values(completionData.weeks || {}).reduce((sum, week) => {
                    return sum + (week[habit.id] ? 1 : 0);
                }, 0);
            } else {
                completed = Object.entries(completionData)
                    .filter(([k]) => k !== 'weeks')
                    .reduce((sum, [_, dayData]) => {
                        return sum + (dayData[habit.id] ? 1 : 0);
                    }, 0);
            }
            const goal = isWeekly ? 6 : habit.goal;
            const progress = goal > 0 ? Math.round((completed / goal) * 100) : 0;
            return { ...habit, completed, progress };
        }).sort((a, b) => b.progress - a.progress);
    };

    const topDailyHabits = getHabitProgress(dailyHabits, false).slice(0, 12);
    const topWeeklyHabits = getHabitProgress(weeklyHabits, true).slice(0, 5);

    // Pathways data
    const pathways = [
        { name: 'Career', current: 2, longest: 5 },
        { name: 'Health', current: 4, longest: 7 },
        { name: 'Growth', current: 1, longest: 3 },
        { name: 'Social', current: 3, longest: 4 },
    ];

    // Generate bar chart data for overall progress
    const barChartData = Array.from({ length: 7 }, (_, i) => ({
        day: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][i],
        value: Math.random() * 100
    }));

    return (
        <div className="progress-sidebar">
            {/* Overall Daily Progress */}
            <div className="card sidebar-card stagger-4">
                <h3 className="card-title">Overall Daily Progress</h3>
                <div className="progress-chart">
                    <div className="bar-chart">
                        {barChartData.map((bar, idx) => (
                            <div key={idx} className="bar-wrapper">
                                <div
                                    className="bar"
                                    style={{ height: `${bar.value}%` }}
                                />
                                <span className="bar-label">{bar.day}</span>
                            </div>
                        ))}
                    </div>
                    <div className="progress-percentage">
                        <span className="percentage-value">{overallProgress}%</span>
                        <span className="percentage-label">Complete</span>
                    </div>
                </div>
            </div>

            {/* Top 12 Daily Habits */}
            <div className="card sidebar-card stagger-5">
                <h3 className="card-title">Top 12 Daily Habits</h3>
                <div className="habits-list">
                    {topDailyHabits.map((habit, idx) => (
                        <div key={habit.id} className="habit-list-item">
                            <span className="habit-rank">{idx + 1}.</span>
                            <span className="habit-name">{habit.name}</span>
                            <div className="habit-progress">
                                <div className="progress-bar small">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${habit.progress}%`,
                                            background: habit.color || 'var(--accent-cyan)'
                                        }}
                                    />
                                </div>
                                <span className="progress-text">{habit.progress}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Pathways */}
            <div className="card sidebar-card">
                <h3 className="card-title">Pathways</h3>
                <div className="pathways-list">
                    <div className="pathways-header">
                        <span></span>
                        <span className="pathway-col">Current Streak</span>
                        <span className="pathway-col">Longest Streak</span>
                    </div>
                    {pathways.map((pathway, idx) => (
                        <div key={idx} className="pathway-item">
                            <span className="pathway-name">{pathway.name}</span>
                            <span className="pathway-value">{pathway.current}</span>
                            <span className="pathway-value longest">{pathway.longest}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top 5 Weekly Habits */}
            <div className="card sidebar-card">
                <h3 className="card-title">Top 5 Weekly Habits</h3>
                <div className="habits-list small-list">
                    {topWeeklyHabits.map((habit, idx) => (
                        <div key={habit.id} className="habit-list-item">
                            <span className="habit-rank">{idx + 1}.</span>
                            <span className="habit-name">{habit.name}</span>
                            <span className="habit-completed">{habit.completed}/{6}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProgressSidebar;
