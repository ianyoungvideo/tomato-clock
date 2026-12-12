import React from 'react';
import { useOutletContext } from 'react-router-dom';
import './Setting.css';
import NumberInput from '../components/settings/NumberInput';
import SelectInput from '../components/settings/SelectInput';
import SettingRow from '../components/settings/SettingRow';
import SettingSection from '../components/settings/SettingSection';
import ToggleSwitch from '../components/settings/ToggleSwitch';

function Setting() {
    // 1. 從大禮包把時間與修改函式拿出來
    const {
        pomodoroTime, setPomodoroTime,
        shortBreakTime, setShortBreakTime,
        longBreakTime, setLongBreakTime,
        longBreakInterval, setLongBreakInterval,
        language, setLanguage,
        t,
        autoBreak, setAutoBreak
    } = useOutletContext();

    return (
        <div className="setting-page-container">
            {/* 區塊 1：時間設定 */}
            <SettingSection title={t.settingTitle}>
                
                <SettingRow label={t.focus}>
                    <div className="input-with-unit">
                        <NumberInput 
                            value={pomodoroTime} 
                            onChange={(newVal) => setPomodoroTime(newVal)} 
                        />
                        <span>{t.minuteUnit}</span>
                    </div>
                </SettingRow>

                <SettingRow label={t.shortBreak}>
                    <div className="input-with-unit">
                        <NumberInput 
                            value={shortBreakTime} 
                            onChange={(newVal) => setShortBreakTime(newVal)} 
                        />
                        <span>{t.minuteUnit}</span>
                    </div>
                </SettingRow>

                <SettingRow label={t.longBreak}>
                    <div className="input-with-unit">
                        <NumberInput 
                            value={longBreakTime} 
                            onChange={(newVal) => setLongBreakTime(newVal)} 
                        />
                        <span>{t.minuteUnit}</span>
                    </div>
                </SettingRow>

            </SettingSection>

            {/* 區塊 2：循環機制 */}
            <SettingSection title={t.cycleTitle}>
                
                <SettingRow label={t.longBreakInterval}>
                    <SelectInput 
                        value={longBreakInterval} 
                        options={[
                            { label: '2', value: 2 },
                            { label: '3', value: 3 },
                            { label: '4', value: 4 },
                            { label: '5', value: 5 },
                            { label: '6', value: 6 }
                        ]}
                        onChange={(newVal) => setLongBreakInterval(newVal)} 
                    />
                </SettingRow>
                
                <SettingRow label={t.autoBreak}>
                    <ToggleSwitch 
                        checked={autoBreak} 
                        onChange={(newVal) => { setAutoBreak(newVal); }} 
                    />
                </SettingRow>

            </SettingSection>

            {/* 區塊 3：偏好設定 */}
            <SettingSection title={t.preferencesTitle}>
                
                <SettingRow label={t.language}>
                    <SelectInput
                        value={language}
                        options={[
                            { label: '繁體中文', value: 'zh' },
                            { label: 'English', value: 'en' }
                        ]}
                        onChange={(newVal) => setLanguage(newVal)}
                    />
                </SettingRow>

            </SettingSection>
        </div>
    );
}

export default Setting;