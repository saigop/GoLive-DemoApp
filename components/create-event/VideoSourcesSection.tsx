import React from 'react';

const VideoSourcesSection: React.FC = () => {
    return (
        <section>
            <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4 border-b border-slate-200 dark:border-slate-800">Video Sources</h2>
            <div className="pt-6">
                <div className="flex flex-col gap-6">
                    <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-slate-900/50">
                        <div className="flex justify-between items-center">
                            <p className="text-slate-800 dark:text-white text-lg font-bold">Primary Source</p>
                            <span className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-500/10 px-3 py-1 rounded-full">
                                <span className="material-symbols-outlined text-base">check_circle</span>
                                Connected
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 mb-4">Configure the primary AWS MediaLive Channel.</p>
                        <label className="flex flex-col w-full">
                            <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">MediaLive Channel ID or ARN</p>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] h-14 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal" placeholder="e.g., arn:aws:medialive:us-east-1:123456789012:channel:1234567" value="" />
                        </label>
                    </div>
                    <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-slate-900/50">
                        <div className="flex justify-between items-center">
                            <p className="text-slate-800 dark:text-white text-lg font-bold">Backup Source</p>
                            <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 bg-slate-500/10 px-3 py-1 rounded-full">
                                <span className="material-symbols-outlined text-base">remove_circle</span>
                                Not Configured
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 mt-1 mb-4">Configure a backup AWS MediaLive Channel for redundancy.</p>
                        <label className="flex flex-col w-full">
                            <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">MediaLive Channel ID or ARN</p>
                            <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#1c2327] h-14 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] p-[15px] text-base font-normal leading-normal" placeholder="Optional backup channel" value="" />
                        </label>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSourcesSection;
