// src/components/RangeSlider.js
import React from 'react';
import './RangeSlider.css';

function RangeSlider({ value, min = 0, max = 100, onChange }) {
  return (
    <div className="range-slider-group">
      <input
        type="range"
        className="setting-slider"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="slider-value">{value}%</span>
    </div>
  );
}

export default RangeSlider;