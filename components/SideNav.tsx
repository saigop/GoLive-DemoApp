import React from 'react';
import { Page } from '../types';

interface SideNavProps {
    currentPage: Page;
    onNavigate: (page: Page) => void;
}

const NavButton: React.FC<{
    page: Page;
    currentPage: Page;
    onNavigate: (page: Page) => void;
    icon: string;
    label: string;
}> = ({ page, currentPage, onNavigate, icon, label }) => {
    const isActive = currentPage === page;
    const activeClasses = 'bg-primary/20 text-primary dark:text-white';
    const inactiveClasses = 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-primary/20';

    return (
        <a
            href="#"
            onClick={(e) => {
                e.preventDefault();
                onNavigate(page);
            }}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive ? activeClasses : inactiveClasses}`}
        >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>{icon}</span>
            <p className="text-sm font-medium leading-normal">{label}</p>
        </a>
    );
};

const SideNav: React.FC<SideNavProps> = ({ currentPage, onNavigate }) => {
    return (
        <nav className="flex w-64 flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50 p-4">
            <div className="flex flex-col gap-4 flex-grow">
                <div className="flex items-center gap-3 px-3 py-2">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9sNgXX9h-vWi8nZgcVlWsyzNG-KkUKx7Z0fMVErUAUqWVUi9XBk125_kEvopCx5O0hd8P69SsHtZFoZkasMY_gO2RYIM8oVvvAw5fDuHE7vCm3Ej2nFKolrQh_anLDv41rEy4bMyuhARQSKJ976DfNwDJmrvK13mINR4RWkteveNvE12rjZU78PM_-gL-Ls4-YmYhqaECC4DfP1lQVV8Mrxgu3MDJiMYgdhu0_me2nBPOYzlDBCovftBPpuYMp7n5zrlwa4Nm1Oo")` }}></div>
                    <div className="flex flex-col">
                        <h1 className="text-gray-900 dark:text-white text-base font-medium leading-normal">EventStream</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Admin Panel</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2 mt-4">
                    <NavButton page="dashboard" currentPage={currentPage} onNavigate={onNavigate} icon="dashboard" label="Dashboard" />
                    <NavButton page="analytics" currentPage={currentPage} onNavigate={onNavigate} icon="pie_chart" label="Analytics" />
                    <NavButton page="users" currentPage={currentPage} onNavigate={onNavigate} icon="group" label="User Management" />
                </div>
            </div>
            <div className="mt-auto">
                <NavButton page="settings" currentPage={currentPage} onNavigate={onNavigate} icon="settings" label="Settings" />
                <a 
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        alert('Logout successful!');
                    }}
                    className="flex items-center gap-3 px-3 py-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-primary/20 rounded-lg"
                >
                    <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">logout</span>
                    <p className="text-sm font-medium leading-normal">Logout</p>
                </a>
            </div>
        </nav>
    );
};

export default SideNav;