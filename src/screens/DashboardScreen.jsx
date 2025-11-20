import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Plus, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import './DashboardScreen.css';

const DashboardScreen = ({ onNavigate }) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="dashboard-screen container">
            <header className="dashboard-header">
                <div>
                    <h1 className="text-xl">Good Morning, Alex</h1>
                    <p className="text-light text-sm">{today}</p>
                </div>
                <div className="avatar">A</div>
            </header>

            <section className="status-section">
                <Card className="status-card">
                    <div className="flex justify-between items-center mb-md">
                        <h2 className="text-lg">Today's Status</h2>
                        <span className="badge badge-warning">Pending Log</span>
                    </div>
                    <p className="text-light text-sm mb-md">You haven't logged your pain symptoms yet today.</p>
                    <Button fullWidth onClick={() => onNavigate('log')}>
                        <Plus size={18} /> Log Symptoms
                    </Button>
                </Card>
            </section>

            <section className="quick-stats">
                <div className="stat-card">
                    <TrendingUp size={20} className="text-primary" />
                    <span className="stat-value">4.2</span>
                    <span className="stat-label">Avg Pain (7d)</span>
                </div>
                <div className="stat-card">
                    <Calendar size={20} className="text-primary" />
                    <span className="stat-value">12</span>
                    <span className="stat-label">Streak Days</span>
                </div>
            </section>

            <section className="recent-activity">
                <div className="flex justify-between items-center mb-md">
                    <h2 className="text-lg">Recent Activity</h2>
                    <Button variant="text" onClick={() => onNavigate('trends')}>View All</Button>
                </div>

                <div className="activity-list">
                    <Card className="activity-item" padding={false}>
                        <div className="activity-content">
                            <div className="activity-icon bg-primary-light">
                                <AlertCircle size={16} color="var(--color-primary)" />
                            </div>
                            <div className="activity-details">
                                <p className="activity-title">Moderate Pain (6/10)</p>
                                <p className="activity-time">Yesterday, 8:30 PM</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="activity-item" padding={false}>
                        <div className="activity-content">
                            <div className="activity-icon bg-secondary-light">
                                <AlertCircle size={16} color="var(--color-secondary)" />
                            </div>
                            <div className="activity-details">
                                <p className="activity-title">Medication Taken</p>
                                <p className="activity-time">Yesterday, 9:00 AM</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </section>
        </div>
    );
};

export default DashboardScreen;
