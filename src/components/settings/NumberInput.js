// src/components/NumberInput.js
import React from 'react';
import './NumberInput.css';

function NumberInput({ value, min = 1, max = 120, onChange }) {
  const handleChange = (e) => {
    const num = Number(e.target.value);
    if (Number.isNaN(num)) return;
    onChange(Math.max(min, Math.min(max, num)));
  };

  return (
    <div className="number-input-group">
      <input
        type="number"
        className="setting-number-input"
        value={value}
        min={min}
        max={max}
        onChange={handleChange}
      />
    </div>
  );
}

export default NumberInput;