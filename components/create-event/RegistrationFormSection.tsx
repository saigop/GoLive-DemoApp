import React from 'react';

const RegistrationFormSection: React.FC = () => {
    return (
        <section>
            <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4 border-b border-slate-200 dark:border-slate-800">Registration Form</h2>
            <div className="pt-6">
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-slate-900/50">
                    <p className="text-slate-500 dark:text-slate-400">
                        Registration form settings and field customization options will be available here. This feature is currently under development.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RegistrationFormSection;
