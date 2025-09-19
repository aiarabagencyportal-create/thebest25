import React, { useState } from 'react';
import { User, Status, UserRole } from '../../types';
import { PlusIcon, EditIcon, DeleteIcon } from '../icons/IconCollection';
import Modal from '../common/Modal';
import Toggle from '../common/Toggle';

const mockUsers: User[] = [
    { id: 1, email: 'admin@thebest.com', role: UserRole.SuperAdmin, status: Status.Active, lastLogin: '03:17 19/09/2025' },
    { id: 2, email: 'editor@thebest.com', role: UserRole.Editor, status: Status.Active, lastLogin: '11:45 21/05/2024' },
    { id: 3, email: 'data1@thebest.com', role: UserRole.DataEntry, status: Status.Active, lastLogin: '16:30 22/01/2024' },
    { id: 4, email: 'viewer@thebest.com', role: UserRole.Viewer, status: Status.Disabled, lastLogin: '-' },
];

const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
    const baseClasses = 'px-3 py-1 text-xs font-bold rounded-full text-black';
    const statusClasses = {
        [Status.Active]: 'bg-green-400',
        [Status.Disabled]: 'bg-red-400',
        [Status.Enabled]: 'bg-yellow-400',
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const RoleBadge: React.FC<{ role: UserRole }> = ({ role }) => {
    const baseClasses = 'px-3 py-1 text-xs font-bold rounded-full';
    const roleClasses = {
        [UserRole.SuperAdmin]: 'bg-brand-primary text-black',
        [UserRole.Editor]: 'bg-blue-400 text-black',
        [UserRole.Viewer]: 'bg-gray-400 text-black',
        [UserRole.DataEntry]: 'bg-brand-secondary text-white',
    };
    return <span className={`${baseClasses} ${roleClasses[role]}`}>{role}</span>;
};

const Users: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
        <div className="bg-brand-surface p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white">إدارة المستخدمين</h2>
                    <p className="text-brand-text-dark">إدارة حسابات الإدارة والصلاحيات</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <PlusIcon className="w-5 h-5"/>
                    <span>إضافة مستخدم جديد</span>
                </button>
            </div>
            
            <div className="overflow-x-auto">
                <h3 className="text-white font-bold my-4">قائمة المستخدمين ({mockUsers.length})</h3>
                <table className="w-full text-sm text-right text-brand-text-light">
                    <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                        <tr>
                            <th scope="col" className="px-6 py-3">المستخدم</th>
                            <th scope="col" className="px-6 py-3">الدور</th>
                            <th scope="col" className="px-6 py-3">الحالة</th>
                            <th scope="col" className="px-6 py-3">آخر تسجيل دخول</th>
                            <th scope="col" className="px-6 py-3">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockUsers.map((user) => (
                            <tr key={user.id} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                <td className="px-6 py-4 font-medium text-white">
                                    <p>{user.email}</p>
                                </td>
                                <td className="px-6 py-4"><RoleBadge role={user.role}/></td>
                                <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                                <td className="px-6 py-4">{user.lastLogin}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-4">
                                        <button aria-label="Edit User" className="text-blue-400 hover:text-blue-300 flex items-center gap-1">
                                            <EditIcon className="w-4 h-4"/> تعديل
                                        </button>
                                        <button aria-label="Delete User" className="text-red-500 hover:text-red-400 flex items-center gap-1">
                                            <DeleteIcon className="w-4 h-4"/> حذف
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <Modal title="إضافة مستخدم جديد" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
            <div className="space-y-4 text-brand-text-light">
                 <div>
                    <label className="block mb-2 text-sm font-medium">البريد الإلكتروني *</label>
                    <input type="email" placeholder="user@example.com" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                 <div>
                    <label className="block mb-2 text-sm font-medium">كلمة المرور *</label>
                    <input type="password" placeholder="********" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">الدور *</label>
                    <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full p-2.5">
                        <option value={UserRole.SuperAdmin}>{UserRole.SuperAdmin}</option>
                        <option value={UserRole.Editor}>{UserRole.Editor}</option>
                        <option value={UserRole.DataEntry}>{UserRole.DataEntry}</option>
                         <option value={UserRole.Viewer}>{UserRole.Viewer}</option>
                    </select>
                </div>
                <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium">الحالة</label>
                    <Toggle initial={true} />
                </div>
            </div>
        </Modal>
        </>
    );
};

export default Users;