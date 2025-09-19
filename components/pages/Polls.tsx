import React, { useState } from 'react';
import { Poll, Status } from '../../types';
import { PlusIcon, EditIcon, DeleteIcon } from '../icons/IconCollection';
import Modal from '../common/Modal';
import Toggle from '../common/Toggle';


const mockPolls: Poll[] = [
    { id: 1, title: 'أفضل مطرب في العام', category: 'موزيكا', candidates: 8, votes: 4500, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 2, title: 'أفضل أغنية في العام', category: 'موزيكا', candidates: 12, votes: 3290, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 3, title: 'أفضل ممثل في العام', category: 'سينما', candidates: 6, votes: 9670, status: Status.Enabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
    { id: 4, title: 'أفضل فيلم في العام', category: 'سينما', candidates: 10, votes: 2340, status: Status.Disabled, createdAt: '١٤٤٤/٠٣/١٧ هـ' },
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

const Polls: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="bg-brand-surface p-8 rounded-lg">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-white">إدارة الاستفتاءات</h2>
                        <p className="text-brand-text-dark">إضافة وتعديل وحذف استطلاعات التصويت</p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <PlusIcon className="w-5 h-5"/>
                        <span>إضافة استطلاع جديد</span>
                    </button>
                </div>
                <div className="mb-4">
                    <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full md:w-1/4 p-2.5">
                        <option selected>تصفية حسب الفئة: جميع الفئات</option>
                        <option value="1">موزيكا</option>
                        <option value="2">سينما</option>
                    </select>
                </div>
                
                <div className="overflow-x-auto">
                    <h3 className="text-white font-bold my-4">قائمة الاستفتاءات (4)</h3>
                    <table className="w-full text-sm text-right text-brand-text-light">
                        <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                            <tr>
                                <th scope="col" className="px-6 py-3">العنوان</th>
                                <th scope="col" className="px-6 py-3">الفئة</th>
                                <th scope="col" className="px-6 py-3">المرشحين</th>
                                <th scope="col" className="px-6 py-3">الأصوات</th>
                                <th scope="col" className="px-6 py-3">الحالة</th>
                                <th scope="col" className="px-6 py-3">تاريخ الإنشاء</th>
                                <th scope="col" className="px-6 py-3">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockPolls.map((poll) => (
                                <tr key={poll.id} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                    <td className="px-6 py-4 font-medium text-white">{poll.title}</td>
                                    <td className="px-6 py-4">{poll.category}</td>
                                    <td className="px-6 py-4">{poll.candidates}</td>
                                    <td className="px-6 py-4">{poll.votes.toLocaleString()}</td>
                                    <td className="px-6 py-4"><StatusBadge status={poll.status} /></td>
                                    <td className="px-6 py-4">{poll.createdAt}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-4">
                                            <button aria-label="Edit Poll" className="text-blue-400 hover:text-blue-300"><EditIcon className="w-5 h-5"/></button>
                                            <button aria-label="Delete Poll" className="text-red-500 hover:text-red-400"><DeleteIcon className="w-5 h-5"/></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal title="إضافة استطلاع جديد" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="space-y-4 text-brand-text-light">
                    <div>
                        <label className="block mb-2 text-sm font-medium">الفئة *</label>
                        <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full p-2.5">
                            <option>اختر الفئة</option>
                            <option>موزيكا</option>
                            <option>سينما</option>
                        </select>
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium">العنوان بالعربية *</label>
                        <input type="text" placeholder="أفضل مطرب في العام" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                    </div>
                     <div>
                        <label className="block mb-2 text-sm font-medium">العنوان بالإنجليزية</label>
                        <input type="text" placeholder="Best Artist of the Year" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium">الوصف</label>
                        <textarea rows={3} placeholder="وصف قصير للاستطلاع" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-2 text-sm font-medium">بداية التصويت</label>
                            <input type="datetime-local" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                        </div>
                        <div>
                            <label className="block mb-2 text-sm font-medium">نهاية التصويت</label>
                            <input type="datetime-local" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="block text-sm font-medium">ترتيب العرض</label>
                        <input type="number" defaultValue="0" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg w-20 p-2.5 text-center" />
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="block text-sm font-medium">حالة النشر</label>
                        <Toggle initial={true} />
                    </div>
                    <p className="text-xs text-brand-text-dark">اختر الفئة، ثم إبدأ بإضافة المرشحين.</p>
                </div>
            </Modal>
        </>
    );
};

export default Polls;