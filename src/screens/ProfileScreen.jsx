import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { User, Settings, Bell, Moon, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import './ProfileScreen.css';

const ProfileScreen = () => {
    const settings = [
        { icon: Bell, label: 'Notifications', type: 'toggle', value: true },
        { icon: Moon, label: 'Dark Mode', type: 'toggle', value: false },
        { icon: Settings, label: 'Account Settings', type: 'link' },
        { icon: HelpCircle, label: 'Help & Support', type: 'link' },
    ];

    return (
        <div className="profile-screen container">
            <header className="profile-header">
                <div className="profile-avatar">
                    <User size={40} />
                </div>
                <h1 className="text-xl mt-md">Alex Johnson</h1>
                <p className="text-light">alex.johnson@example.com</p>
                <Button variant="outline" className="mt-md">Edit Profile</Button>
            </header>

            <section className="settings-section">
                <h2 className="text-md mb-md text-light">Preferences</h2>
                <Card padding={false}>
                    {settings.map((item, index) => (
                        <div key={index} className="setting-item">
                            <div className="flex items-center gap-md">
                                <div className="setting-icon">
                                    <item.icon size={20} />
                                </div>
                                <span className="setting-label">{item.label}</span>
                            </div>
                            {item.type === 'toggle' ? (
                                <label className="switch">
                                    <input type="checkbox" defaultChecked={item.value} />
                                    <span className="slider round"></span>
                                </label>
                            ) : (
                                <ChevronRight size={20} className="text-light" />
                            )}
                        </div>
                    ))}
                </Card>
            </section>

            <div className="logout-container">
                <button className="logout-button">
                    <LogOut size={20} />
                    <span>Log Out</span>
                </button>
                <p className="version-text">Version 1.0.0</p>
            </div>
        </div>
    );
};

export default ProfileScreen;
