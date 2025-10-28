
import React from 'react';
import { User } from '../types';

interface UserTableProps {
    users: User[];
    searchTerm: string;
    onDeleteUser: (userId: number) => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, searchTerm, onDeleteUser }) => {
    
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const UserRow: React.FC<{ user: User }> = ({ user }) => (
        <tr className="border-t border-t-gray-200 dark:border-t-[#3b4b54]">
            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-black dark:text-white">{user.name}</td>
            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-gray-500 dark:text-[#9db0b9]">{user.email}</td>
            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-gray-500 dark:text-[#9db0b9]">{user.eventRegistered}</td>
            <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal text-gray-500 dark:text-[#9db0b9]">{user.registrationDate}</td>
            <td className="h-[72px] px-4 py-2 text-sm font-bold leading-normal tracking-[0.015em]">
                <div className="flex justify-end gap-2 text-gray-500 dark:text-gray-400">
                    <button onClick={() => alert(`Emailing ${user.name}`)} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span></button>
                    <button onClick={() => alert(`Blocking ${user.name}`)} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>block</span></button>
                    <button onClick={() => onDeleteUser(user.id)} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-white/10"><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>delete</span></button>
                </div>
            </td>
        </tr>
    );

    return (
        <div className="overflow-x-auto @container">
            <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-[#3b4b54] bg-white dark:bg-[#111618]">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-100 dark:bg-[#1c2327]">
                            <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[25%]">Name</th>
                            <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[25%]">Email</th>
                            <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[20%]">Event Registered</th>
                            <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[15%]">Registration Date</th>
                            <th className="px-4 py-3 text-sm font-medium leading-normal text-gray-600 dark:text-white w-[15%] text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => <UserRow key={user.id} user={user} />)}
                    </tbody>
                </table>
            </div>
            {filteredUsers.length === 0 && (
                <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                    No users found.
                </div>
            )}
        </div>
    );
};

export default UserTable;
