
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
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
    const activeClasses = 'text-primary dark:text-primary';
    const inactiveClasses = 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary';

    return (
        <button
            onClick={() => onNavigate(page)}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? activeClasses : inactiveClasses}`}
        >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{icon}</span>
            <span>{label}</span>
        </button>
    );
};


const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-white/10 px-6 sm:px-10 py-3 bg-background-light dark:bg-[#111618]">
            <div className="flex items-center gap-4 text-black dark:text-white">
                <div className="size-6">
                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                        <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd"></path>
                        <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd"></path>
                    </svg>
                </div>
                <h2 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Event Management Dashboard</h2>
            </div>
            <div className="flex flex-1 justify-end items-center gap-4">
                <div className="flex items-center gap-6">
                    <NavButton page="dashboard" currentPage={currentPage} onNavigate={onNavigate} icon="grid_view" label="Dashboard" />
                    <NavButton page="analytics" currentPage={currentPage} onNavigate={onNavigate} icon="analytics" label="Analytics" />
                    <NavButton page="users" currentPage={currentPage} onNavigate={onNavigate} icon="group" label="User Management" />
                </div>
                <div className="w-px h-6 bg-gray-200 dark:bg-white/10 mx-2"></div>
                <div className="flex items-center gap-4">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                        <span className="truncate">Create New Event</span>
                    </button>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAV8pWxSNKrIA_p_bxAD82onwocC9-zx-XSiaAhkO3o1iOEzZLX88w0JHxN-3rE-yWxGAILtbA8MGj7ULlKhaGlx9l0vuohjs44jxo6ympoE9uRqsXnTqOC62SLMer_675xyYa2JK-2TrtcUxbz6UozQ53qxwjXdXBBrhIaiKpU2Kp1g7BHDNhiJ-Y594LF9_K5CCTxvp4QYiNWsKNTYtaSDpstY4i0ELsVKcw3LFtaC3CNbkRd1VI3MtQUoHdrw8uuF-H4O93YH4M")` }}></div>
                </div>
            </div>
        </header>
    );
};

export default Header;
