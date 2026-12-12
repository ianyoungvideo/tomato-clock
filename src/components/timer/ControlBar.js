// src/components/ControlBar.js
import React from 'react';
import './ControlBar.css';

function ControlBar({ isRunning, onToggleTimer, onReset, onSkip, t }) {
  return (
    <div className="control-bar">
      <button
        type="button"
        className="control-btn secondary"
        onClick={onReset}
        title="重置當前時間"
        aria-label="重置當前時間"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>

      <button
        type="button"
        className={`control-btn primary ${isRunning ? 'running' : ''}`}
        onClick={onToggleTimer}
      >
        {isRunning ? t.pause : t.start}
      </button>

      <button
        type="button"
        className="control-btn secondary"
        onClick={onSkip}
        title="跳過此階段"
        aria-label="跳過此階段"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="5 4 15 12 5 20 5 4" />
          <line x1="19" y1="5" x2="19" y2="19" />
        </svg>
      </button>
    </div>
  );
}

export default ControlBar;