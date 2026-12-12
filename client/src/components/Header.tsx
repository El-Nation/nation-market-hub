import React from 'react';
import type { Provider } from '../types';
import { UserCheck, LogIn, LayoutDashboard, LogOut, Shield } from 'lucide-react';

interface HeaderProps {
    currentProvider: Provider | null;
    viewingDashboard: boolean;
    onToggleDashboard: () => void;
    currentAdmin: { name: string; email: string; role: string } | null;
    viewingAdminDashboard: boolean;
    onToggleAdminDashboard: () => void;
    currentCustomer: { id: number; full_name: string; email: string; phone: string; location: string } | null;
    viewingCustomerDashboard: boolean;
    onToggleCustomerDashboard: () => void;
    onOpenRegisterModal: () => void;
    onOpenLoginModal: () => void;
    onLogout: () => void;
    onAdminLogout: () => void;
    onCustomerLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    currentProvider,
    viewingDashboard,
    onToggleDashboard,
    currentAdmin,
    viewingAdminDashboard,
    onToggleAdminDashboard,
    currentCustomer,
    viewingCustomerDashboard,
    onToggleCustomerDashboard,
    onOpenRegisterModal,
    onOpenLoginModal,
    onLogout,
    onAdminLogout,
    onCustomerLogout,
}) => {
    return (
        <header className="header">
            <div className="container header-inner">
                {/* Brand Logo */}
                <a
                    href="#"
                    className="header-brand"
                    onClick={(e) => {
                        e.preventDefault();
                        if (viewingDashboard) onToggleDashboard();
                        if (viewingAdminDashboard) onToggleAdminDashboard();
                        if (viewingCustomerDashboard) onToggleCustomerDashboard();
                    }}
                >
                    <img
                        src="/logo.png"
                        alt="Nation Market Hub Logo"
                        className="header-brand-logo"
                    />
                    <div className="header-brand-text">
                        <h1 className="header-brand-title">
                            Nation Market <span className="gradient-text">Hub</span>
                        </h1>
                        <span className="header-brand-subtitle">
                            SERVICE MARKETPLACE
                        </span>
                    </div>
                </a>

                {/* Right Side Navigation */}
                <div className="header-actions">
                    {currentAdmin ? (
                        <div className="header-actions">
                            <button
                                className="btn-secondary"
                                onClick={onToggleAdminDashboard}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, borderColor: '#86efac', color: '#15803d', background: '#f0fdf4' }}
                            >
                                <Shield size={16} />
                                {viewingAdminDashboard ? 'Marketplace' : 'Admin Moderation'}
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={onAdminLogout}
                                style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem', color: '#b91c1c', borderColor: '#fca5a5', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                            >
                                <LogOut size={15} />
                                Sign Out Admin
                            </button>
                        </div>
                    ) : currentProvider ? (
                        <div className="header-actions">
                            <button
                                className="btn-secondary"
                                onClick={onToggleDashboard}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}
                            >
                                <LayoutDashboard size={16} style={{ color: '#0284c7' }} />
                                {viewingDashboard ? 'Marketplace' : 'My Dashboard'}
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={onLogout}
                                style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem', color: '#b91c1c', borderColor: '#fca5a5', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                            >
                                <LogOut size={15} />
                                Logout
                            </button>
                        </div>
                    ) : currentCustomer ? (
                        <div className="header-actions">
                            <button
                                className="btn-secondary"
                                onClick={onToggleCustomerDashboard}
                                style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, borderColor: '#bae6fd', color: '#0369a1', background: '#f0f9ff' }}
                            >
                                <LayoutDashboard size={16} style={{ color: '#0284c7' }} />
                                {viewingCustomerDashboard ? 'Marketplace' : 'My Requests'}
                            </button>
                            <button
                                className="btn-secondary"
                                onClick={onCustomerLogout}
                                style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem', color: '#b91c1c', borderColor: '#fca5a5', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                            >
                                <LogOut size={15} />
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <div className="header-actions">
                            <button
                                className="btn-secondary"
                                onClick={onOpenLoginModal}
                                style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}
                            >
                                <LogIn size={16} />
                                Login
                            </button>
                            <button
                                className="btn-primary"
                                onClick={onOpenRegisterModal}
                                style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                            >
                                <UserCheck size={16} />
                                Join as Provider
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
