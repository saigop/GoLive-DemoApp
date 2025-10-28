import React from 'react';
import { Page, CreateEventSection } from '../../types';

interface CreateEventSideNavProps {
    onNavigate: (page: Page) => void;
    activeSection: CreateEventSection;
    onSectionChange: (section: CreateEventSection) => void;
}

const NavLink: React.FC<{ section: CreateEventSection; icon: string; text: string; active?: boolean; onClick: () => void }> = ({ icon, text, active = false, onClick }) => {
    const activeClasses = "bg-primary/20 text-primary";
    const inactiveClasses = "text-slate-600 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800";
    return (
        <button onClick={onClick} className={`flex items-center gap-3 px-3 py-2 rounded-lg w-full text-left ${active ? activeClasses : inactiveClasses}`}>
            <span className={`material-symbols-outlined ${active ? 'fill' : ''}`}>{icon}</span>
            <p className="text-sm font-medium leading-normal">{text}</p>
        </button>
    )
}

const CreateEventSideNav: React.FC<CreateEventSideNavProps> = ({ onNavigate, activeSection, onSectionChange }) => {
    return (
        <aside className="flex flex-col w-64 bg-background-light dark:bg-[#10171a] p-4 border-r border-slate-200 dark:border-slate-800">
            <div className="flex-grow flex flex-col gap-4">
                <div className="flex gap-3 items-center cursor-pointer" onClick={() => onNavigate('dashboard')}>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDjiMAdYM9z-jJdhbfmG7n8p9vDwYUpo7Ynt2Yqx4v77KiraHHOoYkq4RkLT0noYkq7WSgZoPT-Tv-mJflHf7KwwtB5UiVqB7fIehXC8Ujjtk9YCArVaIuoKMtYnttzP8nKY3V_SMxAK_NlbhPIa6hDpIXSUOqUnLMOdfI77bsElhkO4A0dd3dQrR5NLh6u1z0ME3TpBhYb2rAHxV0kxp7PGZutvfkgATG8rTc3ERiacNuKctrc_W-Sia28GqhnhvYqHbLIiKDWmKM")` }}></div>
                    <div className="flex flex-col">
                        <h1 className="text-slate-900 dark:text-white text-base font-medium leading-normal">AWS Elemental Events</h1>
                        <p className="text-slate-500 dark:text-[#9db0b9] text-sm font-normal leading-normal">Administrator Panel</p>
                    </div>
                </div>
                <nav className="flex flex-col gap-2 mt-4">
                    <NavLink section="details" icon="info" text="Event Details" active={activeSection === 'details'} onClick={() => onSectionChange('details')} />
                    <NavLink section="security" icon="lock" text="Access & Security" active={activeSection === 'security'} onClick={() => onSectionChange('security')} />
                    <NavLink section="video" icon="video_stable" text="Video Sources" active={activeSection === 'video'} onClick={() => onSectionChange('video')} />
                    <NavLink section="registration" icon="assignment" text="Registration Form" active={activeSection === 'registration'} onClick={() => onSectionChange('registration')} />
                </nav>
            </div>
            <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-white text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Save Draft</span>
            </button>
        </aside>
    );
};

export default CreateEventSideNav;