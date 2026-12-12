// src/components/SessionTracker.js
import React from 'react';
import './SessionTracker.css';

function SessionTracker({ completedInCycle, longBreakInterval, totalToday, t }) {
  const dots = Array.from({ length: longBreakInterval }, (_, index) => index < completedInCycle);

  return (
    <div className="session-tracker">
      <div className="cycle-progress">
        <span className="tracker-label">{t.longBreckCycle}</span>
        <div className="cycle-dots" aria-label={`已完成 ${completedInCycle} / ${longBreakInterval} 個週期`}>
          {dots.map((filled, idx) => (
            <span key={idx} className={`cycle-dot ${filled ? 'filled' : ''}`} />
          ))}
        </div>
      </div>

      <div className="tracker-divider" />

      <div className="today-summary">
        <span className="tracker-label">{t.completedToday}</span>
        <span className="today-count">{totalToday} {t.pomodoros}</span>
      </div>
    </div>
  );
}

export default SessionTracker;