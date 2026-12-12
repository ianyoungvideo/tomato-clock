// src/components/timer/ModeSwitcher.js
import React from 'react';
import './ModeSwitcher.css';

function ModeSwitcher({ currentMode, onSelectMode, t }) {
    return (
        <div className="mode-switcher">
            <button 
                className={`mode-button ${currentMode === 'pomodoro' ? 'active' : ''}`}
                onClick={() => onSelectMode('pomodoro')}
            >
                {t.modePomodoro}
            </button>
            <button 
                className={`mode-button ${currentMode === 'shortBreak' ? 'active' : ''}`}
                onClick={() => onSelectMode('shortBreak')}
            >
                {t.modeShortBreak}
            </button>
            <button 
                className={`mode-button ${currentMode === 'longBreak' ? 'active' : ''}`}
                onClick={() => onSelectMode('longBreak')}
            >
                {t.modeLongBreak}
            </button>
        </div>
    );
}

export default ModeSwitcher;