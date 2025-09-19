import React, { useState } from 'react';
import { Category, Status } from '../../types';
import { PlusIcon, EditIcon, DeleteIcon } from '../icons/IconCollection';
import Modal from '../common/Modal';
import Toggle from '../common/Toggle';

const mockCategories: Category[] = [
    { id: 1, title: 'موسيقى', titleEn: 'Music', description: 'أفضل الفنانين والمطربين', order: 1, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 2, title: 'سينما', titleEn: 'Cinema', description: 'أفضل الممثلين والأفلام', order: 2, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 3, title: 'رياضة', titleEn: 'Sports', description: 'أفضل اللاعبين والأندية', order: 4, status: Status.Enabled, createdAt: '-' },
    { id: 4, title: 'دراما', titleEn: 'Drama', description: 'أفضل المسلسلات والدراما', order: 3, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 5, title: 'راديو', titleEn: 'Radio', description: 'أفضل البرامج الإذاعية', order: 5, status: Status.Disabled, createdAt: '-' },
    { id: 6, title: 'اونلاين', titleEn: 'Online', description: 'أفضل المحتوى الرقمي', order: 6, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
];

const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
    const baseClasses = 'px-3 py-1 text-xs font-bold rounded-full text-black';
    const statusClasses = {
        [Status.Enabled]: 'bg-green-400',
        [Status.Disabled]: 'bg-red-400',
        [Status.Active]: 'bg-blue-400',
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};


const Categories: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
        <div className="bg-brand-surface p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white">إدارة الفئات</h2>
                    <p className="text-brand-text-dark">إضافة وتعديل وحذف فئات التصويت</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <PlusIcon className="w-5 h-5"/>
                    <span>إضافة فئة جديدة</span>
                </button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-right text-brand-text-light">
                    <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                        <tr>
                            <th scope="col" className="px-6 py-3">العنوان (عربي/انجليزي)</th>
                            <th scope="col" className="px-6 py-3">الوصف</th>
                            <th scope="col" className="px-6 py-3">الترتيب</th>
                            <th scope="col" className="px-6 py-3">الحالة</th>
                            <th scope="col" className="px-6 py-3">تاريخ الإنشاء</th>
                            <th scope="col" className="px-6 py-3">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockCategories.map((category) => (
                            <tr key={category.id} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                <td className="px-6 py-4 font-medium text-white">
                                    {category.title}
                                    <span className="block text-xs text-brand-text-dark">{category.titleEn}</span>
                                </td>
                                <td className="px-6 py-4">{category.description}</td>
                                <td className="px-6 py-4">{category.order}</td>
                                <td className="px-6 py-4"><StatusBadge status={category.status} /></td>
                                <td className="px-6 py-4">{category.createdAt}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-4">
                                        <button aria-label="Edit Category" className="text-blue-400 hover:text-blue-300"><EditIcon className="w-5 h-5"/></button>
                                        <button aria-label="Delete Category" className="text-red-500 hover:text-red-400"><DeleteIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <Modal title="إضافة فئة جديدة" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
            <div className="space-y-4 text-brand-text-light">
                <div>
                    <label className="block mb-2 text-sm font-medium">العنوان (بالعربية) *</label>
                    <input type="text" placeholder="مثال: موسيقى" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">العنوان (بالإنجليزية)</label>
                    <input type="text" placeholder="Example: Music" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">الوصف</label>
                    <textarea rows={3} placeholder="وصف قصير للفئة" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
                </div>
                 <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium">ترتيب العرض</label>
                    <input type="number" defaultValue="0" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg w-20 p-2.5 text-center" />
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

export default Categories;