import React, {useState, useEffect} from 'react';
import { HashRouter as Router, Routes, Route, Outlet, Link, useLocation } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Setting from './pages/Setting';

function Expend() {
  return(
    <div> 
    </div>
  );
}

function AppLayout() {
  const location = useLocation();
  const [language, setLanguage] = useState('en');


  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [completedInCycle, setCompletedInCycle] = useState(0);
  const [totalToday, setTotalToday] = useState(0);

  const [tasks, setTasks] = useState([]);
  const [activeTaskId, setActiveTaskId] = useState(null);

  const [pomodoroTime, setPomodoroTime] = useState(25);
  const [shortBreakTime, setShortBreakTime] = useState(5);
  const [longBreakTime, setLongBreakTime] = useState(15);
  const [longBreakInterval, setLongBreakInterval] = useState(4);

  const [autoBreak, setAutoBreak] = useState(false);

  // App.js 內的字典
const translations = {
  zh: {
    // 設定頁
    settingTitle: "時間設定 (分鐘)",
    focus: "專注時間",
    shortBreak: "短休息",
    longBreak: "長休息",
    cycleTitle: "循環機制",
    preferencesTitle: "偏好設定",
    longBreakInterval: "長休息間隔 (次)",
    autoBreak: "自動開始休息", 
    language: "語言", 
    minuteUnit: "分鐘",
    // 首頁
    start: "開始",
    pause: "暫停",
    skip: "跳過",
    modePomodoro: "專注",
    modeShortBreak: "短休息",
    modeLongBreak: "長休息",
    // 新增：SessionTracker 用的翻譯
    longBreakCycle: "長休息週期",
    completedToday: "今日完成",
    pomodoros: "顆番茄",
  },
  en: {
    // 設定頁
    settingTitle: "Time Settings (min)",
    focus: "Focus Time",
    shortBreak: "Short Break",
    longBreak: "Long Break",
    cycleTitle: "Cycle Engine",
    longBreakInterval: "Long Break Interval",
    autoBreak: "Auto-start Breaks", 
    preferencesTitle: "Preferences",
    language: "Language", 
    minuteUnit: "min",
    // 首頁
    start: "START",
    pause: "PAUSE",
    skip: "Skip",
    modePomodoro: "Pomodoro",
    modeShortBreak: "Short Break",
    modeLongBreak: "Long Break",
    // 新增：SessionTracker 用的翻譯
    longBreakCycle: "Long Break Cycle",
    completedToday: "Completed Today",
    pomodoros: "Pomodoros",
  }
};



  useEffect(() => {

    if (mode === 'pomodoro') {
      setTimeLeft(pomodoroTime * 60);
    } else if (mode === 'shortBreak') {
      setTimeLeft(shortBreakTime * 60);
    } else if (mode === 'longBreak') {
      setTimeLeft(longBreakTime * 60);
    }
  }, [mode, pomodoroTime, shortBreakTime, longBreakTime]);
  
// src/App.js

  useEffect(() => {
    let timer; 

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000); 
    } 
    else if (timeLeft === 0 && isRunning) { 
        if (mode === 'pomodoro') {
            // 【專注結束 ➔ 切換到休息】
            const newCompleted = completedInCycle + 1;
            setCompletedInCycle(newCompleted);
            setTotalToday(prev => prev + 1);

            if (newCompleted % longBreakInterval === 0) {
                setMode('longBreak');
                setTimeLeft(longBreakTime * 60);
            }
            else {
                setMode('shortBreak');
                setTimeLeft(shortBreakTime * 60);
            }

            // 只有專注結束時，才根據 autoBreak 決定要不要繼續倒數
            if (!autoBreak) {
                setIsRunning(false);
            }
        }
        else {
            // 【休息結束 ➔ 切回專注】
            setMode('pomodoro');
            setTimeLeft(pomodoroTime * 60); 
            
            if (mode === 'longBreak') {
              setCompletedInCycle(0);
            }
            
            // 休息結束後，強迫暫停，等你手動點擊開始！
            setIsRunning(false);
        }
    } 

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [isRunning, timeLeft, mode, completedInCycle, longBreakInterval, autoBreak, pomodoroTime, shortBreakTime, longBreakTime]);

  const handleSkip = () => {
      // 1. 決定下一個模式
      if (mode === 'pomodoro') {
        const newCompleted = completedInCycle + 1;
        setCompletedInCycle(newCompleted);
        setTotalToday(prev => prev + 1);

        if (newCompleted % longBreakInterval === 0) {
          setMode('longBreak');
        } else {
          setMode('shortBreak');
        }
      } else {
        setMode('pomodoro');
        if (mode === 'longBreak') {
          setCompletedInCycle(0);
        }
      }
      
      // 2. 跳過後，一律預設為暫停狀態（因為是你手動跳過的）
      setIsRunning(false);
    };
  
  const contextValue = {
  mode, 
  setMode: (newMode) => {
      setMode(newMode);
      setIsRunning(false);
    },
  timeLeft, setTimeLeft,
  isRunning, setIsRunning,
  handleSkip,
  completedInCycle, setCompletedInCycle,
  totalToday, setTotalToday,
  tasks, setTasks,
  activeTaskId, setActiveTaskId,
  pomodoroTime, setPomodoroTime,
  shortBreakTime, setShortBreakTime,
  longBreakTime, setLongBreakTime,
  longBreakInterval, setLongBreakInterval,
  autoBreak, setAutoBreak,
  language,setLanguage,
  t : translations[language]
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand-title">
          Tomato Clock
        </Link>

        {location.pathname === '/' ? (
          <Link to="/setting" className="nav-icon-btn" aria-label="前往設定">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </Link>
        ) : (
          <Link to="/" className="nav-icon-btn" aria-label="回到首頁">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </Link>
        )}
      </header>

      <main className="app-main">
        <Outlet context={contextValue} />
      </main>
    </div>
  );
}



function App() {
  return (
    <Router>
      <Routes>
        <Route element = {<AppLayout/>}>
        <Route path = "/" element = {<Home/>}></Route>
        <Route path = "/setting" element = {<Setting/>}></Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
