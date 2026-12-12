// src/components/TaskList.js
import React, { useState } from 'react';
import './TaskList.css';

function TaskList({
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onSelectActiveTask,
  onDeleteTask,
}) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onAddTask(trimmed);
    setInputValue('');
  };

  return (
    <section className="task-list-card">
      <div className="task-list-header">
        <h3>今日專注清單</h3>
        <span className="task-counter">
          {tasks.filter((t) => t.completed).length} / {tasks.length}
        </span>
      </div>

      <form className="task-input-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="task-input"
          placeholder="輸入待辦事項，按 Enter 新增..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="task-add-btn">
          新增
        </button>
      </form>

      <ul className="task-items">
        {tasks.length === 0 ? (
          <li className="task-empty">目前沒有待辦任務，新增一項開始專注吧。</li>
        ) : (
          tasks.map((task) => {
            const isSelected = task.id === activeTaskId;
            return (
              <li
                key={task.id}
                className={`task-item ${isSelected ? 'selected' : ''} ${
                  task.completed ? 'completed' : ''
                }`}
                onClick={() => onSelectActiveTask(task.id)}
              >
                <button
                  type="button"
                  className="task-check-btn"
                  aria-label="標記完成狀態"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleTask(task.id);
                  }}
                >
                  {task.completed && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>

                <span className="task-text">{task.title}</span>

                {isSelected && <span className="task-focus-tag">進行中</span>}

                <button
                  type="button"
                  className="task-delete-btn"
                  aria-label="刪除任務"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTask(task.id);
                  }}
                >
                  ×
                </button>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}

export default TaskList;