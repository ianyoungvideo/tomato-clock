import React from 'react';
import { useOutletContext } from 'react-router-dom';
import './Home.css';
import ControlBar from '../components/timer/ControlBar';
import ModeSwitcher from '../components/timer/ModeSwitcher';
import SessionTracker from '../components/timer/SessionTracker';
import TimerDisplay from '../components/timer/TimerDisplay';

function Home() {
  const {
    mode,
    setMode,
    timeLeft,
    setTimeLeft,
    isRunning,
    setIsRunning,
    completedInCycle,
    longBreakInterval,
    totalToday,
    handleSkip,
    pomodoroTime,
    shortBreakTime,
    longBreakTime,
    t
  } = useOutletContext();

  const handleReset = () => {
    setIsRunning(false);
    if (mode === 'pomodoro') {
      setTimeLeft(pomodoroTime * 60);
    } else if (mode === 'shortBreak') {
      setTimeLeft(shortBreakTime * 60);
    } else if (mode === 'longBreak') {
      setTimeLeft(longBreakTime * 60);
    }
  };

  let currentTotalTime = 25 * 60;
  if (mode === 'pomodoro') {
    currentTotalTime = pomodoroTime * 60;
  } else if (mode === 'shortBreak') {
    currentTotalTime = shortBreakTime * 60;
  } else if (mode === 'longBreak') {
    currentTotalTime = longBreakTime * 60;
  }

  return (
    <div className="home-container">
      <div className="control-stage">
        <ControlBar
          isRunning={isRunning}
          onToggleTimer={() => setIsRunning(!isRunning)}
          onReset={handleReset}
          onSkip={handleSkip}
          t={t}
        />
      </div>

      <div className="dashboard-row">
        <div className="mode-stage">
          <ModeSwitcher
            currentMode={mode}
            onSelectMode={setMode}
            t={t}
          />
        </div>
        <div className="tracker-stage">
          <SessionTracker
            completedInCycle={completedInCycle}
            longBreakInterval={longBreakInterval}
            totalToday={totalToday}
            t={t}
          />
        </div>
      </div>

      <div className="timer-stage">
        <TimerDisplay
          timeLeft={timeLeft}
          totalTime={currentTotalTime}
          mode={mode}
          t={t}
        />
      </div>
    </div>
  );
}

export default Home;