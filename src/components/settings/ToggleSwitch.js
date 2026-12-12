// src/components/settings/ToggleSwitch.js
import React from 'react';
import './ToggleSwitch.css';

function ToggleSwitch({ checked, onChange }) {
  return (
    <label className="setting-toggle-switch">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="setting-toggle-slider"></span>
    </label>
  );
}

export default ToggleSwitch;