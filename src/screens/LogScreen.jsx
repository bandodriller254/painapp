import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import { ArrowLeft, Save } from 'lucide-react';
import './LogScreen.css';

const LogScreen = ({ onNavigate }) => {
    const [severity, setSeverity] = useState(5);
    const [location, setLocation] = useState('');
    const [painType, setPainType] = useState('');
    const [notes, setNotes] = useState('');

    const locations = ['Head', 'Neck', 'Shoulders', 'Back', 'Arms', 'Hands', 'Hips', 'Legs', 'Feet'];
    const painTypes = ['Throbbing', 'Sharp', 'Dull', 'Aching', 'Burning', 'Stabbing'];

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate saving
        alert('Pain log saved!');
        onNavigate('dashboard');
    };

    const getSeverityColor = (val) => {
        if (val <= 3) return 'var(--color-success)';
        if (val <= 6) return 'var(--color-warning)';
        return 'var(--color-error)';
    };

    return (
        <div className="log-screen container">
            <header className="screen-header">
                <button className="back-button" onClick={() => onNavigate('dashboard')}>
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-lg">Log Symptoms</h1>
                <div style={{ width: 24 }}></div> {/* Spacer for centering */}
            </header>

            <form onSubmit={handleSubmit} className="log-form">
                <Card className="mb-md">
                    <h2 className="text-md mb-md">Pain Severity</h2>
                    <div className="severity-display" style={{ color: getSeverityColor(severity) }}>
                        {severity}
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={severity}
                        onChange={(e) => setSeverity(parseInt(e.target.value))}
                        className="severity-slider"
                        style={{ accentColor: getSeverityColor(severity) }}
                    />
                    <div className="flex justify-between text-sm text-light mt-sm">
                        <span>Mild</span>
                        <span>Moderate</span>
                        <span>Severe</span>
                    </div>
                </Card>

                <Card className="mb-md">
                    <h2 className="text-md mb-md">Location</h2>
                    <div className="chip-grid">
                        {locations.map(loc => (
                            <button
                                key={loc}
                                type="button"
                                className={`chip ${location === loc ? 'active' : ''}`}
                                onClick={() => setLocation(loc)}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </Card>

                <Card className="mb-md">
                    <h2 className="text-md mb-md">Type of Pain</h2>
                    <div className="chip-grid">
                        {painTypes.map(type => (
                            <button
                                key={type}
                                type="button"
                                className={`chip ${painType === type ? 'active' : ''}`}
                                onClick={() => setPainType(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </Card>

                <Card className="mb-lg">
                    <h2 className="text-md mb-md">Notes</h2>
                    <textarea
                        rows="3"
                        placeholder="Any additional details..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full"
                    ></textarea>
                </Card>

                <Button type="submit" fullWidth>
                    <Save size={18} /> Save Entry
                </Button>
            </form>
        </div>
    );
};

export default LogScreen;
