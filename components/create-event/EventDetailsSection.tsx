import React from 'react';

const EventDetailsSection: React.FC = () => {
    return (
        <section>
            <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4 border-b border-slate-200 dark:border-slate-800">Event Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div className="md:col-span-2">
                    <label className="flex flex-col w-full">
                        <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">Event Name</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] h-14 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal" placeholder="Enter the name of your event" value="" />
                    </label>
                </div>
                <div className="md:col-span-2">
                    <label className="flex flex-col w-full">
                        <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">Event Description</p>
                        <textarea className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] min-h-36 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal" placeholder="Provide a detailed description for your event"></textarea>
                    </label>
                </div>
                <div>
                    <label className="flex flex-col w-full">
                        <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">Start Date &amp; Time</p>
                        <div className="relative">
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] h-14 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal pr-10" type="datetime-local" defaultValue="2024-08-15T10:00" />
                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">calendar_month</span>
                        </div>
                    </label>
                </div>
                <div>
                    <label className="flex flex-col w-full">
                        <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">End Date &amp; Time</p>
                        <div className="relative">
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] h-14 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal pr-10" type="datetime-local" defaultValue="2024-08-15T12:00" />
                            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">calendar_month</span>
                        </div>
                    </label>
                </div>
            </div>
        </section>
    );
};

export default EventDetailsSection;
