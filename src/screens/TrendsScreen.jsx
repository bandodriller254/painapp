import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Card from '../components/Card';
import { Calendar, Filter } from 'lucide-react';
import './TrendsScreen.css';

const TrendsScreen = () => {
    const data = [
        { day: 'Mon', pain: 3 },
        { day: 'Tue', pain: 5 },
        { day: 'Wed', pain: 2 },
        { day: 'Thu', pain: 6 },
        { day: 'Fri', pain: 4 },
        { day: 'Sat', pain: 7 },
        { day: 'Sun', pain: 4 },
    ];

    const history = [
        { id: 1, date: 'Today, 9:00 AM', pain: 4, location: 'Back', type: 'Dull' },
        { id: 2, date: 'Yesterday, 8:30 PM', pain: 6, location: 'Head', type: 'Throbbing' },
        { id: 3, date: 'Yesterday, 2:00 PM', pain: 3, location: 'Knees', type: 'Aching' },
        { id: 4, date: 'Fri, Oct 24', pain: 5, location: 'Back', type: 'Sharp' },
    ];

    const getBarColor = (val) => {
        if (val <= 3) return 'var(--color-success)';
        if (val <= 6) return 'var(--color-warning)';
        return 'var(--color-error)';
    };

    return (
        <div className="trends-screen container">
            <header className="screen-header">
                <h1 className="text-xl">Pain Trends</h1>
                <button className="icon-button">
                    <Filter size={20} />
                </button>
            </header>

            <Card className="mb-lg">
                <div className="flex justify-between items-center mb-md">
                    <h2 className="text-md">Weekly Overview</h2>
                    <span className="text-sm text-light">Last 7 Days</span>
                </div>
                <div style={{ height: 200, width: '100%', marginLeft: -20 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis hide domain={[0, 10]} />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="pain" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={getBarColor(entry.pain)} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <section>
                <h2 className="text-lg mb-md">History</h2>
                <div className="history-list">
                    {history.map(item => (
                        <Card key={item.id} className="history-item" padding={false}>
                            <div className="history-content">
                                <div
                                    className="pain-indicator"
                                    style={{ backgroundColor: getBarColor(item.pain) }}
                                >
                                    {item.pain}
                                </div>
                                <div className="history-details">
                                    <div className="flex justify-between">
                                        <span className="history-location">{item.location}</span>
                                        <span className="history-date">{item.date}</span>
                                    </div>
                                    <span className="history-type">{item.type}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default TrendsScreen;
