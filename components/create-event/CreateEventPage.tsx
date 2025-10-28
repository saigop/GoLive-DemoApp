import React, { useState } from 'react';
import CreateEventSideNav from './CreateEventSideNav';
import EventDetailsSection from './EventDetailsSection';
import AccessSecuritySection from './AccessSecuritySection';
import VideoSourcesSection from './VideoSourcesSection';
import RegistrationFormSection from './RegistrationFormSection';
import { Page, CreateEventSection } from '../../types';

interface CreateEventPageProps {
    onNavigate: (page: Page) => void;
}

const CreateEventPage: React.FC<CreateEventPageProps> = ({ onNavigate }) => {
    const [activeSection, setActiveSection] = useState<CreateEventSection>('details');

    const renderSection = () => {
        switch (activeSection) {
            case 'details':
                return <EventDetailsSection />;
            case 'security':
                return <AccessSecuritySection />;
            case 'video':
                return <VideoSourcesSection />;
            case 'registration':
                return <RegistrationFormSection />;
            default:
                return <EventDetailsSection />;
        }
    }

    return (
        <div className="flex h-auto min-h-screen w-full bg-background-light dark:bg-background-dark">
            <CreateEventSideNav
                onNavigate={onNavigate}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
            />
            <main className="flex-1 p-8">
                <div className="max-w-4xl mx-auto">
                    <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
                        <div className="flex min-w-72 flex-col gap-1">
                            <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Create New Event</p>
                            <p className="text-slate-500 dark:text-[#9db0b9] text-base font-normal leading-normal">Fill in the details below to configure and publish your event.</p>
                        </div>
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                            <span className="truncate">Publish Event</span>
                        </button>
                    </header>
                    <div className="flex flex-col gap-8">
                        {renderSection()}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CreateEventPage;