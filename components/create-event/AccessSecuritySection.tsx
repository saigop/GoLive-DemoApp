import React from 'react';

const AccessSecuritySection: React.FC = () => {
    return (
        <section>
            <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4 border-b border-slate-200 dark:border-slate-800">Access &amp; Security</h2>
            <div className="pt-6">
                <p className="text-slate-800 dark:text-white text-base font-medium leading-normal pb-2">Authentication Type</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <label className="flex items-center p-4 rounded-lg border-2 border-primary bg-primary/10 cursor-pointer">
                        <input defaultChecked={true} className="form-radio text-primary focus:ring-primary" name="auth_type" type="radio" />
                        <span className="ml-3 text-slate-800 dark:text-white font-medium">Public</span>
                    </label>
                    <label className="flex items-center p-4 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-primary cursor-pointer">
                        <input className="form-radio text-primary focus:ring-primary" name="auth_type" type="radio" />
                        <span className="ml-3 text-slate-800 dark:text-white font-medium">Email Only</span>
                    </label>
                    <label className="flex items-center p-4 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-primary cursor-pointer">
                        <input className="form-radio text-primary focus:ring-primary" name="auth_type" type="radio" />
                        <span className="ml-3 text-slate-800 dark:text-white font-medium">Password</span>
                    </label>
                    <label className="flex items-center p-4 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-primary cursor-pointer">
                        <input className="form-radio text-primary focus:ring-primary" name="auth_type" type="radio" />
                        <span className="ml-3 text-slate-800 dark:text-white font-medium">Paid</span>
                    </label>
                </div>
            </div>
        </section>
    );
};

export default AccessSecuritySection;
