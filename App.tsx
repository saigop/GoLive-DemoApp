import React, { useState, useEffect } from 'react';
import UserManagementPage from './components/UserManagementPage';
import DashboardPage from './components/DashboardPage';
import AnalyticsPage from './components/AnalyticsPage';
import SideNav from './components/SideNav';
import CreateEventPage from './components/create-event/CreateEventPage';
import { Page } from './types';
import LoadingSpinner from './components/LoadingSpinner';
import SettingsPage from './components/SettingsPage';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('dashboard');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500); // Simulate network delay
        return () => clearTimeout(timer);
    }, [currentPage]);

    if (currentPage === 'create-event') {
        return <CreateEventPage onNavigate={setCurrentPage} />;
    }

    const renderPage = () => {
        if (loading) {
            return <LoadingSpinner />;
        }
        switch (currentPage) {
            case 'dashboard':
                return <DashboardPage onNavigate={setCurrentPage} />;
            case 'analytics':
                return <AnalyticsPage onNavigate={setCurrentPage} />;
            case 'users':
                return <UserManagementPage onNavigate={setCurrentPage} />;
            case 'settings':
                return <SettingsPage />;
            default:
                return <DashboardPage onNavigate={setCurrentPage} />;
        }
    };

    return (
        <div className="flex h-full min-h-screen">
            <SideNav currentPage={currentPage} onNavigate={setCurrentPage} />
            <div className="flex-1 flex flex-col">
                {renderPage()}
            </div>
        </div>
    );
};

export default App;