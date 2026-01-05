import React, { useState, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import WeeklyOverview from './components/WeeklyOverview';
import DailyHabits from './components/DailyHabits';
import WeeklyHabits from './components/WeeklyHabits';
import ProgressSidebar from './components/ProgressSidebar';
import NameBox from './components/NameBox';

// Sample habits data
const initialDailyHabits = [
  { id: 'h1', name: 'Morning Meditation', goal: 25, color: '#00d4ff' },
  { id: 'h2', name: 'Exercise', goal: 20, color: '#ff6b9d' },
  { id: 'h3', name: 'Read 30 Minutes', goal: 25, color: '#ffd700' },
  { id: 'h4', name: 'Drink 8 Glasses Water', goal: 30, color: '#00ff88' },
  { id: 'h5', name: 'Practice Coding', goal: 20, color: '#a855f7' },
  { id: 'h6', name: 'Journal Writing', goal: 15, color: '#ff7b00' },
  { id: 'h7', name: 'Healthy Meal Prep', goal: 20, color: '#06b6d4' },
  { id: 'h8', name: 'Sleep by 11 PM', goal: 25, color: '#ec4899' },
];

const initialWeeklyHabits = [
  { id: 'w1', name: 'Deep Clean Room', goal: 4, color: '#00d4ff' },
  { id: 'w2', name: 'Weekly Review', goal: 4, color: '#ff6b9d' },
  { id: 'w3', name: 'Meal Planning', goal: 4, color: '#ffd700' },
  { id: 'w4', name: 'Social Connection', goal: 3, color: '#00ff88' },
  { id: 'w5', name: 'Creative Project', goal: 2, color: '#a855f7' },
];

function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [dailyHabits] = useState(initialDailyHabits);
  const [weeklyHabits] = useState(initialWeeklyHabits);

  // Completion data: { dayNumber: { habitId: true/false }, weeks: { weekNum: { habitId: true/false } } }
  const [completionData, setCompletionData] = useState(() => {
    // Generate some sample data
    const data = { weeks: {} };
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      data[day] = {};
      dailyHabits.forEach(habit => {
        // Random completion for demo
        data[day][habit.id] = Math.random() > 0.6;
      });
    }

    for (let week = 1; week <= 6; week++) {
      data.weeks[week] = {};
      weeklyHabits.forEach(habit => {
        data.weeks[week][habit.id] = Math.random() > 0.5;
      });
    }

    return data;
  });

  const handleMonthChange = useCallback((direction) => {
    setCurrentMonth(prev => {
      let newMonth = prev + direction;
      if (newMonth < 0) {
        setCurrentYear(y => y - 1);
        return 11;
      }
      if (newMonth > 11) {
        setCurrentYear(y => y + 1);
        return 0;
      }
      return newMonth;
    });
  }, []);

  const toggleDailyHabit = useCallback((habitId, day) => {
    setCompletionData(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [habitId]: !prev[day]?.[habitId]
      }
    }));
  }, []);

  const toggleWeeklyHabit = useCallback((habitId, week) => {
    setCompletionData(prev => ({
      ...prev,
      weeks: {
        ...prev.weeks,
        [week]: {
          ...prev.weeks?.[week],
          [habitId]: !prev.weeks?.[week]?.[habitId]
        }
      }
    }));
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <Header
          currentMonth={currentMonth}
          currentYear={currentYear}
          onMonthChange={handleMonthChange}
        />
      </header>

      <main className="dashboard-main">
        <WeeklyOverview
          habits={dailyHabits}
          completionData={completionData}
          currentMonth={currentMonth}
          currentYear={currentYear}
        />

        <DailyHabits
          habits={dailyHabits}
          completionData={completionData}
          onToggle={toggleDailyHabit}
          currentMonth={currentMonth}
          currentYear={currentYear}
        />

        <WeeklyHabits
          habits={weeklyHabits}
          completionData={completionData}
          onToggle={toggleWeeklyHabit}
          currentMonth={currentMonth}
          currentYear={currentYear}
        />
      </main>

      <aside className="dashboard-sidebar">
        <ProgressSidebar
          dailyHabits={dailyHabits}
          weeklyHabits={weeklyHabits}
          completionData={completionData}
        />
        <NameBox initialName="Name Box" />
      </aside>
    </div>
  );
}

export default App;
