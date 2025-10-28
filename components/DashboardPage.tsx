import React from 'react';
import { mockEventInfo } from '../constants';
import { EventInfo, Page } from '../types';

interface DashboardPageProps {
    onNavigate: (page: Page) => void;
}

const StatusBadge: React.FC<{ status: EventInfo['status'] }> = ({ status }) => {
    const baseClasses = "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium";
    const statusMap = {
        Live: {
            classes: "bg-green-500/10 text-green-400",
            dotClasses: "bg-green-400",
        },
        Draft: {
            classes: "bg-yellow-500/10 text-yellow-400",
            dotClasses: "bg-yellow-400",
        },
        Archived: {
            classes: "bg-gray-500/10 text-gray-400",
            dotClasses: "bg-gray-400",
        }
    };
    const { classes, dotClasses } = statusMap[status];
    return (
        <div className={`${baseClasses} ${classes}`}>
            <span className={`size-2 rounded-full ${dotClasses}`}></span> {status}
        </div>
    );
};

const SourceStatusBadge: React.FC<{ status: EventInfo['sourceStatus'] }> = ({ status }) => {
    const baseClasses = "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium";
    const statusMap = {
        Connected: {
            classes: "bg-blue-500/10 text-blue-400",
            dotClasses: "bg-blue-400",
        },
        Inactive: {
            classes: "bg-gray-500/10 text-gray-400",
            dotClasses: "bg-gray-400",
        }
    };
    const { classes, dotClasses } = statusMap[status];
    return (
        <div className={`${baseClasses} ${classes}`}>
            <span className={`size-2 rounded-full ${dotClasses}`}></span> {status}
        </div>
    );
};

const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
    return (
        <>
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-white/10 px-6 sm:px-10 py-3 bg-white dark:bg-[#111618]">
                <h2 className="text-black dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Dashboard</h2>
                <div className="flex flex-1 justify-end items-center gap-4">
                    <label className="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                            <div className="text-gray-500 dark:text-[#9db0b9] flex border-none bg-gray-200 dark:bg-[#283339] items-center justify-center pl-3 rounded-l-lg border-r-0">
                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
                            </div>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-black dark:text-white focus:outline-0 focus:ring-0 border-none bg-gray-200 dark:bg-[#283339] focus:border-none h-full placeholder:text-gray-500 placeholder:dark:text-[#9db0b9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search events..." value="" readOnly />
                        </div>
                    </label>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onNavigate('create-event')}
                            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                            <span className="truncate">Create New Event</span>
                        </button>
                    </div>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAV8pWxSNKrIA_p_bxAD82onwocC9-zx-XSiaAhkO3o1iOEzZLX88w0JHxN-3rE-yWxGAILtbA8MGj7ULlKhaGlx9l0vuohjs44jxo6ympoE9uRqsXnTqOC62SLMer_675xyYa2JK-2TrtcUxbz6UozQ53qxwjXdXBBrhIaiKpU2Kp1g7BHDNhiJ-Y594LF9_K5CCTxvp4QYiNWsKNTYtaSDpstY4i0ELsVKcw3LFtaC3CNbkRd1VI3MtQUoHdrw8uuF-H4O93YH4M")` }}></div>
                </div>
            </header>
            <main className="flex-1 p-6 sm:p-10">
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-[70%] flex-shrink-0">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-0 pt-0">All Events</h2>
                            <div className="overflow-x-auto @container">
                                <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-[#3b4b54] bg-white dark:bg-[#111618]">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-100 dark:bg-[#1c2327]">
                                                <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[30%]">Event Name & Date</th>
                                                <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[15%]">Auth Type</th>
                                                <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[15%]">Status</th>
                                                <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[20%]">AWS Source Status</th>
                                                <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[20%] text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {mockEventInfo.map(event => (
                                                <tr key={event.id} className="border-t border-t-gray-200 dark:border-t-[#3b4b54]">
                                                    <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-black dark:text-white">{event.name} <br /><span className="text-xs text-gray-500 dark:text-[#9db0b9]">{event.date}</span></td>
                                                    <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-gray-500 dark:text-[#9db0b9]">{event.authType}</td>
                                                    <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal"><StatusBadge status={event.status} /></td>
                                                    <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal"><SourceStatusBadge status={event.sourceStatus} /></td>
                                                    <td className="h-[72px] px-4 py-2 text-sm font-bold leading-normal tracking-[0.015em]">
                                                        <div className="flex justify-end gap-2 text-gray-500 dark:text-gray-400">
                                                            <button onClick={() => onNavigate('create-event')} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>edit</span></button>
                                                            <button onClick={() => onNavigate('analytics')} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>analytics</span></button>
                                                            <button onClick={() => alert(`Configuring source for ${event.name}`)} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>settings_input_hdmi</span></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <aside className="w-full lg:w-[30%] flex-shrink-0">
                        <div className="flex flex-col gap-6 sticky top-28">
                            <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-0 pt-0">Analytics</h2>
                            <div className="flex flex-wrap gap-3 px-3 overflow-x-hidden">
                                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-200 dark:bg-[#283339] pl-3 pr-2">
                                    <p className="text-black dark:text-white text-sm font-medium leading-normal">Date Range: Last 30 Days</p>
                                    <span className="material-symbols-outlined text-black dark:text-white" style={{ fontSize: '20px' }}>expand_more</span>
                                </button>
                                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-200 dark:bg-[#283339] pl-3 pr-2">
                                    <p className="text-black dark:text-white text-sm font-medium leading-normal">Event: All Events</p>
                                    <span className="material-symbols-outlined text-black dark:text-white" style={{ fontSize: '20px' }}>expand_more</span>
                                </button>
                            </div>
                            <div className="flex flex-col gap-4 px-4">
                                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-gray-200 dark:border-[#3b4b54] bg-white dark:bg-[#111618]">
                                    <p className="text-gray-600 dark:text-white text-base font-medium leading-normal">Total Unique Viewers</p>
                                    <p className="text-black dark:text-white tracking-light text-2xl font-bold leading-tight">14,839</p>
                                    <p className="text-green-500 dark:text-[#0bda57] text-base font-medium leading-normal">+12.5%</p>
                                </div>
                                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-gray-200 dark:border-[#3b4b54] bg-white dark:bg-[#111618]">
                                    <p className="text-gray-600 dark:text-white text-base font-medium leading-normal">Total Registrations</p>
                                    <p className="text-black dark:text-white tracking-light text-2xl font-bold leading-tight">8,201</p>
                                    <p className="text-green-500 dark:text-[#0bda57] text-base font-medium leading-normal">+8.1%</p>
                                </div>
                                <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-gray-200 dark:border-[#3b4b54] bg-white dark:bg-[#111618]">
                                    <p className="text-gray-600 dark:text-white text-base font-medium leading-normal">Overall Conversion Rate</p>
                                    <p className="text-black dark:text-white tracking-light text-2xl font-bold leading-tight">55.2%</p>
                                    <p className="text-red-500 dark:text-[#fa5f38] text-base font-medium leading-normal">-1.2%</p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </>
    );
};

export default DashboardPage;