import React from 'react';
import ViewingChart from './charts/ViewingChart';
import RegistrationChart from './charts/RegistrationChart';
import { Page } from '../types';

interface AnalyticsPageProps {
    onNavigate: (page: Page) => void;
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ onNavigate }) => {
    return (
        <>
            <header className="flex items-center justify-end whitespace-nowrap border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50 px-6 py-3 sticky top-0 z-10">
                <div className="flex flex-1 justify-end gap-4 items-center">
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-gray-100 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCtlGhZ2fK7vkJyJboAziQ8oNFDU-dzssIxdEnbFTi3JZd4TjPlRuwHSsWjEEnZHilrNrglr33iNSaax7knJiY3YIsomB2All8JzNWHmbvOO5EDgRpspOI4Y73WJFZ7Tx9eA05dehiIDCrW2BbGuGGR3s55t-PZDGrrm-__pKFT2s93MmQqrxWh9Hhlw-qnB1BZmE9-4b327bzCwnxPzEHny0_r_It4lVe3vMgpvNyuS8ACZC2YmP0-mVx-sNhW631GN4eIjQggt-s")` }}></div>
                </div>
            </header>
            <div className="p-6 flex-1 overflow-y-auto bg-background-light dark:bg-background-dark">
                <div className="flex flex-wrap justify-between gap-3 mb-6">
                    <div className="flex min-w-72 flex-col gap-1">
                        <p className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-tight">Event Analytics</p>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Monitor and analyze your event performance.</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-4 items-center mb-6 p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                    <div className="flex-grow">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-select">Select Event</label>
                        <select className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-primary focus:border-primary" id="event-select">
                            <option>All Events</option>
                            <option>Annual Tech Conference 2024</option>
                            <option>Global Marketing Summit</option>
                            <option>Q3 All-Hands Meeting</option>
                        </select>
                    </div>
                    <div className="flex-grow">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="date-range">Date Range</label>
                        <select className="w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-primary focus:border-primary" id="date-range">
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                            <option>Last 90 days</option>
                            <option>All Time</option>
                        </select>
                    </div>
                    <button className="flex items-center justify-center gap-2 h-10 px-4 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary/90 transition-colors mt-6 sm:mt-0">
                        <span className="material-symbols-outlined text-lg">filter_alt</span>
                        <span>Apply Filters</span>
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center size-10 rounded-full bg-primary/20">
                                <span className="material-symbols-outlined text-primary">visibility</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Views</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">12,458</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center size-10 rounded-full bg-success/20">
                                <span className="material-symbols-outlined text-success">how_to_reg</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Registrations</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">3,120</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center size-10 rounded-full bg-warning/20">
                                <span className="material-symbols-outlined text-warning">payments</span>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Conversion Rate</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">25.04%</p>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Viewing Analytics</h3>
                        <ViewingChart />
                    </div>
                    <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark/50">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Registrations by Source</h3>
                        <RegistrationChart />
                    </div>
                </div>
            </div>
        </>
    );
};

export default AnalyticsPage;