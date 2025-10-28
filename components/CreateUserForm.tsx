
import React, { useState } from 'react';
import { mockEvents } from '../constants';
import { User } from '../types';

interface CreateUserFormProps {
    onAddUser: (user: Omit<User, 'id'>) => void;
    onCancel: () => void;
}

const CreateUserForm: React.FC<CreateUserFormProps> = ({ onAddUser, onCancel }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [event, setEvent] = useState('');
    const [registrationDate, setRegistrationDate] = useState(new Date().toISOString().split('T')[0]);
    const [permission, setPermission] = useState('admin');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!firstName || !lastName || !email || !password || !event) {
            alert('Please fill out all required fields.');
            return;
        }

        const selectedEvent = mockEvents.find(e => e.id === event);

        const newUser: Omit<User, 'id'> = {
            name: `${firstName} ${lastName}`,
            email,
            eventRegistered: selectedEvent ? selectedEvent.name : 'N/A',
            registrationDate: new Date(registrationDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };

        onAddUser(newUser);
    };

    return (
        <div className="max-w-3xl mx-auto p-6 sm:p-8 bg-white dark:bg-[#111618] rounded-lg border border-gray-200 dark:border-[#3b4b54]">
            <h3 className="text-xl font-bold text-black dark:text-white mb-6">Create New User Account</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                <div className="md:col-span-2">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Personal Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="first-name">First Name</label>
                            <input className="form-input w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-[#9db0b9] focus:ring-primary focus:border-primary" id="first-name" placeholder="Enter first name" type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="last-name">Last Name</label>
                            <input className="form-input w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-[#9db0b9] focus:ring-primary focus:border-primary" id="last-name" placeholder="Enter last name" type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="email">Email Address</label>
                            <input className="form-input w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-[#9db0b9] focus:ring-primary focus:border-primary" id="email" placeholder="Enter email address" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="password">Password</label>
                            <input className="form-input w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-[#9db0b9] focus:ring-primary focus:border-primary" id="password" placeholder="Set a temporary password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                        </div>
                    </div>
                </div>
                <div className="md:col-span-2 mt-6">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Event Assignments</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-select">Assign to Event</label>
                            <select className="form-select w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white focus:ring-primary focus:border-primary" id="event-select" value={event} onChange={e => setEvent(e.target.value)}>
                                <option value="">Select an event</option>
                                {mockEvents.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="registration-date">Registration Date</label>
                            <input className="form-input w-full rounded-lg border border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327] text-black dark:text-white focus:ring-primary focus:border-primary" id="registration-date" type="date" value={registrationDate} onChange={e => setRegistrationDate(e.target.value)} />
                        </div>
                    </div>
                </div>
                <div className="md:col-span-2 mt-6">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Permission Levels</h4>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <input checked={permission === 'admin'} onChange={() => setPermission('admin')} className="form-radio text-primary dark:text-primary focus:ring-primary border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327]" id="permission-admin" name="permission-level" type="radio" />
                            <label className="ml-2 text-sm text-gray-700 dark:text-gray-300" htmlFor="permission-admin">Administrator - Full access to all features</label>
                        </div>
                        <div className="flex items-center">
                            <input checked={permission === 'editor'} onChange={() => setPermission('editor')} className="form-radio text-primary dark:text-primary focus:ring-primary border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327]" id="permission-editor" name="permission-level" type="radio" />
                            <label className="ml-2 text-sm text-gray-700 dark:text-gray-300" htmlFor="permission-editor">Editor - Manage events and content</label>
                        </div>
                        <div className="flex items-center">
                             <input checked={permission === 'viewer'} onChange={() => setPermission('viewer')} className="form-radio text-primary dark:text-primary focus:ring-primary border-gray-300 dark:border-[#3b4b54] bg-gray-50 dark:bg-[#1c2327]" id="permission-viewer" name="permission-level" type="radio" />
                            <label className="ml-2 text-sm text-gray-700 dark:text-gray-300" htmlFor="permission-viewer">Viewer - View events and analytics</label>
                        </div>
                    </div>
                </div>
                <div className="md:col-span-2 flex justify-end gap-3 mt-8">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-[#283339] text-black dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-[#3b4b54] transition-colors" type="button" onClick={onCancel}>
                        <span className="truncate">Cancel</span>
                    </button>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors" type="submit">
                        <span className="truncate">Create User</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateUserForm;
