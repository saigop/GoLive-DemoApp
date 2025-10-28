import React from 'react';

const SettingsPage: React.FC = () => {
    return (
        <main className="flex-1 p-6 sm:p-10">
            <div className="flex flex-col gap-8">
                <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Settings</h2>
                <div className="bg-white dark:bg-[#111618] rounded-lg p-6 border border-gray-200 dark:border-[#3b4b54]">
                    <p className="text-gray-600 dark:text-gray-300">
                        This is the settings page. Configuration options for the application will be available here in a future update.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default SettingsPage;
