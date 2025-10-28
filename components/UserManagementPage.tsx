import React, { useState } from 'react';
import UserTable from './UserTable';
import CreateUserForm from './CreateUserForm';
import { mockUsers } from '../constants';
import { User, Page } from '../types';

interface UserManagementPageProps {
    onNavigate: (page: Page) => void;
}

type ActiveTab = 'manage' | 'create';

const UserManagementPage: React.FC<UserManagementPageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('manage');
    const [users, setUsers] = useState<User[]>(mockUsers);
    const [searchTerm, setSearchTerm] = useState('');

    const handleAddUser = (newUser: Omit<User, 'id'>) => {
        setUsers(prevUsers => [
            ...prevUsers,
            { ...newUser, id: prevUsers.length + 1 }
        ]);
        setActiveTab('manage');
    };

    const handleDeleteUser = (userId: number) => {
        setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    };

    const TabButton: React.FC<{ tabId: ActiveTab; children: React.ReactNode }> = ({ tabId, children }) => {
        const isActive = activeTab === tabId;
        const activeClasses = 'text-primary dark:text-primary border-b-2 border-primary';
        const inactiveClasses = 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary/50';
        return (
            <button
                className={`flex-1 px-4 py-3 text-center text-sm font-medium -mb-px ${isActive ? activeClasses : inactiveClasses}`}
                onClick={() => setActiveTab(tabId)}
            >
                {children}
            </button>
        );
    };

    return (
        <main className="flex-1 p-6 sm:p-10">
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-6">
                    <h2 className="text-black dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">User Management</h2>
                    <div className="flex border-b border-gray-200 dark:border-[#3b4b54] -mb-6">
                        <TabButton tabId="manage">Manage Existing Users</TabButton>
                        <TabButton tabId="create">Create New User</TabButton>
                    </div>
                </div>
                {activeTab === 'manage' && (
                    <div id="manage-users-tab-content">
                        <div className="flex flex-col gap-4 mt-4">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <label className="flex flex-col min-w-40 !h-10 w-full sm:w-80">
                                    <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                                        <div className="text-gray-500 dark:text-[#9db0b9] flex border-none bg-gray-200 dark:bg-[#283339] items-center justify-center pl-3 rounded-l-lg border-r-0">
                                            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
                                        </div>
                                        <input
                                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-black dark:text-white focus:outline-0 focus:ring-0 border-none bg-gray-200 dark:bg-[#283339] focus:border-none h-full placeholder:text-gray-500 placeholder:dark:text-[#9db0b9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                                            placeholder="Search by name, email..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </label>
                                <div className="flex gap-2">
                                    <button onClick={() => alert('Event filter clicked!')} className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-200 dark:bg-[#283339] pl-3 pr-2 text-sm">
                                        <p className="text-black dark:text-white font-medium leading-normal">Event: All Events</p>
                                        <span className="material-symbols-outlined text-black dark:text-white" style={{ fontSize: '20px' }}>expand_more</span>
                                    </button>
                                    <button onClick={() => alert('Filters clicked!')} className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-gray-200 dark:bg-[#283339] px-3 text-sm">
                                        <span className="material-symbols-outlined text-black dark:text-white" style={{ fontSize: '20px' }}>filter_list</span>
                                        <p className="text-black dark:text-white font-medium leading-normal">Filters</p>
                                    </button>
                                </div>
                            </div>
                            <UserTable users={users} searchTerm={searchTerm} onDeleteUser={handleDeleteUser} />
                        </div>
                    </div>
                )}
                {activeTab === 'create' && (
                    <div id="create-user-tab-content">
                        <CreateUserForm onAddUser={handleAddUser} onCancel={() => setActiveTab('manage')} />
                    </div>
                )}
            </div>
        </main>
    );
};

export default UserManagementPage;