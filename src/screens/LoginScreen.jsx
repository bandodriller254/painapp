import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { Activity } from 'lucide-react';
import './LoginScreen.css';

const LoginScreen = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login
        onLogin();
    };

    return (
        <div className="login-screen">
            <div className="login-header">
                <div className="logo-container">
                    <Activity size={48} color="var(--color-primary)" />
                </div>
                <h1 className="text-xl text-primary">PainTracker</h1>
                <p className="text-light">Manage your health journey</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
                <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Input
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div style={{ marginTop: 'var(--spacing-lg)' }}>
                    <Button type="submit" fullWidth>Sign In</Button>
                </div>

                <div className="text-center mt-md">
                    <Button variant="text">Forgot Password?</Button>
                </div>
            </form>

            <div className="login-footer text-center text-sm text-light">
                <p>Don't have an account? <span className="text-primary" style={{ fontWeight: 600 }}>Sign Up</span></p>
            </div>
        </div>
    );
};

export default LoginScreen;
