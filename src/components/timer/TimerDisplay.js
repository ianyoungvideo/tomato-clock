// src/components/timer/TimerDisplay.js
import React from 'react';
import './TimerDisplay.css';

function TimerDisplay({ timeLeft, totalTime, mode, t }) {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');

  const size = 260;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = totalTime > 0 ? timeLeft / totalTime : 0;
  const strokeDashoffset = circumference * (1 - progress);

  const getModeHint = () => {
    if (mode === 'pomodoro') return t.focusMessage;
    if (mode === 'shortBreak') return t.shortBreakMessage;
    if (mode === 'longBreak') return t.longBreakMessage;
    return '';
  };

  let circleColor;

  if (mode === 'pomodoro') {
    circleColor = '#b86b65';
  }
  else if (mode === 'shortBreak') {
    circleColor = '#739072';
  }
  else if (mode === 'longBreak') {
    circleColor = '#6b8299';
  }

  return (
    <div className="timer-display-wrapper">
      <div className="timer-ring-container">
        <svg className="timer-svg" width={size} height={size}>
          <circle
            className="timer-ring-track"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <circle
            className="timer-ring-progress"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ stroke: circleColor }}
          />
        </svg>

        <div className="timer-center-content">
          <div className="timer-digits">{`${minutes}:${seconds}`}</div>
          <div className="timer-subtitle">{getModeHint()}</div>
        </div>
      </div>
    </div>
  );
}

export default TimerDisplay;