src/
├── components/
│   ├── common/              # 跨頁面共用元件
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── timer/               # Home 頁面的計時核心元件
│   │   ├── ModeSwitcher.js / .css
│   │   ├── TimerDisplay.js / .css
│   │   ├── ControlBar.js / .css
│   │   └── SessionTracker.js / .css
│   ├── tasks/               # Home 頁面的待辦清單元件
│   │   └── TaskList.js / .css
│   └── settings/            # Setting 頁面的表單控制元件
│       ├── SettingSection.js / .css
│       ├── SettingRow.js / .css
│       ├── ToggleSwitch.js / .css
│       ├── NumberInput.js / .css
│       ├── SelectInput.js / .css
│       └── RangeSlider.js / .css
├── pages/
│   ├── Home.js / .css
│   └── Setting.js / .css
└── utils/                   # (建議新增) 純邏輯與瀏覽器 API 工具
    └── soundPlayer.js       # 封裝提示音與白噪音的 Web Audio API