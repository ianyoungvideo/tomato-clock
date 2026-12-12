// src/components/Navbar.js
import React from 'react';
import './Navbar.css';

function Navbar({ activePage, onNavigate }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-dot" />
        <span className="brand-title">Tomato Clock</span>
      </div>
      <nav className="navbar-tabs">
        <button
          type="button"
          className={`nav-tab ${activePage === 'home' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          專注計時
        </button>
        <button
          type="button"
          className={`nav-tab ${activePage === 'setting' ? 'active' : ''}`}
          onClick={() => onNavigate('setting')}
        >
          偏好設定
        </button>
      </nav>
    </header>
  );
}

export default Navbar;