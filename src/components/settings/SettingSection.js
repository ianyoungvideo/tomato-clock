// src/components/SettingSection.js
import React from 'react';
import './SettingSection.css';

function SettingSection({ title, description, children }) {
  return (
    <section className="setting-section">
      <div className="setting-section-head">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
      <div className="setting-section-body">{children}</div>
    </section>
  );
}

export default SettingSection;