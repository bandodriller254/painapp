import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Plus, Pill, Activity, Clock, CheckCircle2, Circle } from 'lucide-react';
import './RemindersScreen.css';

const RemindersScreen = () => {
    const [reminders, setReminders] = useState([
        { id: 1, title: 'Ibuprofen (400mg)', time: '08:00 AM', type: 'medication', active: true, taken: true },
        { id: 2, title: 'Morning Stretch', time: '09:00 AM', type: 'activity', active: true, taken: false },
        { id: 3, title: 'Ibuprofen (400mg)', time: '02:00 PM', type: 'medication', active: true, taken: false },
        { id: 4, title: 'Evening Walk', time: '06:00 PM', type: 'activity', active: false, taken: false },
    ]);

    const toggleReminder = (id) => {
        setReminders(reminders.map(r =>
            r.id === id ? { ...r, active: !r.active } : r
        ));
    };

    const toggleTaken = (id) => {
        setReminders(reminders.map(r =>
            r.id === id ? { ...r, taken: !r.taken } : r
        ));
    };

    return (
        <div className="reminders-screen container">
            <header className="screen-header">
                <h1 className="text-xl">Reminders</h1>
                <button className="icon-button text-primary">
                    <Plus size={24} />
                </button>
            </header>

            <div className="reminders-list">
                {reminders.map(reminder => (
                    <Card key={reminder.id} className={`reminder-item ${!reminder.active ? 'inactive' : ''}`}>
                        <div className="flex items-center gap-md">
                            <div className={`reminder-icon ${reminder.type}`}>
                                {reminder.type === 'medication' ? <Pill size={20} /> : <Activity size={20} />}
                            </div>
                            <div className="reminder-details">
                                <h3 className="reminder-title">{reminder.title}</h3>
                                <div className="flex items-center gap-sm text-light text-sm">
                                    <Clock size={14} />
                                    <span>{reminder.time}</span>
                                </div>
                            </div>
                            <div className="reminder-actions">
                                <button
                                    className={`check-button ${reminder.taken ? 'taken' : ''}`}
                                    onClick={() => toggleTaken(reminder.id)}
                                    disabled={!reminder.active}
                                >
                                    {reminder.taken ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                                </button>
                            </div>
                        </div>
                        <div className="reminder-toggle">
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={reminder.active}
                                    onChange={() => toggleReminder(reminder.id)}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RemindersScreen;
