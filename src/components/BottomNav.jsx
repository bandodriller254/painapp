import React from 'react';
import { LayoutDashboard, PlusCircle, TrendingUp, Bell, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ currentScreen, onNavigate }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
        { id: 'trends', icon: TrendingUp, label: 'Trends' },
        { id: 'log', icon: PlusCircle, label: 'Log', highlight: true },
        { id: 'reminders', icon: Bell, label: 'Reminders' },
        { id: 'profile', icon: User, label: 'Profile' },
    ];

    return (
        <nav className="bottom-nav">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.id;
                return (
                    <button
                        key={item.id}
                        className={`nav-item ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
                        onClick={() => onNavigate(item.id)}
                        aria-label={item.label}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <Icon size={item.highlight ? 28 : 24} />
                        <span className="nav-label">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
};

export default BottomNav;
