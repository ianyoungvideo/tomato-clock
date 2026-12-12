// src/components/SettingRow.js
import React from 'react';
import './SettingRow.css';

function SettingRow({ label, hint, children }) {
  return (
    <div className="setting-row">
      <div className="setting-row-info">
        <span className="setting-row-label">{label}</span>
        {hint && <span className="setting-row-hint">{hint}</span>}
      </div>
      <div className="setting-row-control">{children}</div>
    </div>
  );
}

export default SettingRow;