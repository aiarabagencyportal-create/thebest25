import React, { useState } from 'react';
import { Candidate, Status } from '../../types';
import { PlusIcon, EditIcon, DeleteIcon, UploadIcon } from '../icons/IconCollection';
import Modal from '../common/Modal';
import Toggle from '../common/Toggle';

const mockCandidates: Candidate[] = [
    { id: 1, name: 'عمرو دياب', nameEn: 'Amr Diab', imageUrl: 'https://i.scdn.co/image/ab6761610000e5eb989ed05a78885b5b8a085d56', poll: 'أفضل مطرب', pollId: 1, votes: 1000, status: Status.Enabled },
    { id: 2, name: 'أغنية العام', nameEn: 'Song of the year', imageUrl: 'https://picsum.photos/id/1011/50/50', poll: 'أفضل أغنية', pollId: 2, votes: 1, status: Status.Enabled },
    { id: 3, name: 'أغنية شعبية', nameEn: 'Popular song', imageUrl: 'https://picsum.photos/id/1025/50/50', poll: 'أفضل أغنية شعبية', pollId: 3, votes: 0, status: Status.Enabled },
    { id: 4, name: 'أحمد عز', nameEn: 'Ahmed Ezz', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Ahmed_Ezz_from_Al_Jazeera_2018.jpg/800px-Ahmed_Ezz_from_Al_Jazeera_2018.jpg', poll: 'أفضل ممثل دراما', pollId: 4, votes: 4, status: Status.Enabled },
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

const Candidates: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
        <div className="bg-brand-surface p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white">إدارة المرشحين</h2>
                    <p className="text-brand-text-dark">إضافة وتعديل وحذف المرشحين في التصويتات</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <PlusIcon className="w-5 h-5"/>
                    <span>إضافة مرشح جديد</span>
                </button>
            </div>
            <div className="mb-4">
                <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full md:w-1/4 p-2.5">
                    <option selected>تصفية حسب الاستطلاع: جميع الاستطلاعات</option>
                    <option value="1">أفضل مطرب</option>
                    <option value="2">أفضل أغنية</option>
                </select>
            </div>
            
            <div className="overflow-x-auto">
                <h3 className="text-white font-bold my-4">قائمة المرشحين (4)</h3>
                <table className="w-full text-sm text-right text-brand-text-light">
                    <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                        <tr>
                            <th scope="col" className="px-6 py-3">الصورة</th>
                            <th scope="col" className="px-6 py-3">الاسم</th>
                            <th scope="col" className="px-6 py-3">الاستطلاع</th>
                            <th scope="col" className="px-6 py-3">عدد الأصوات</th>
                            <th scope="col" className="px-6 py-3">الحالة</th>
                            <th scope="col" className="px-6 py-3">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockCandidates.map((candidate) => (
                            <tr key={candidate.id} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                <td className="px-6 py-4">
                                    <img className="w-10 h-10 rounded-full object-cover" src={candidate.imageUrl} alt={candidate.name} />
                                </td>
                                <td className="px-6 py-4 font-medium text-white">
                                    {candidate.name}
                                    <span className="block text-xs text-brand-text-dark">{candidate.nameEn}</span>
                                </td>
                                <td className="px-6 py-4">{candidate.poll}</td>
                                <td className="px-6 py-4">{candidate.votes.toLocaleString()}</td>
                                <td className="px-6 py-4"><StatusBadge status={candidate.status} /></td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-4">
                                        <button aria-label="Edit Candidate" className="text-blue-400 hover:text-blue-300"><EditIcon className="w-5 h-5"/></button>
                                        <button aria-label="Delete Candidate" className="text-red-500 hover:text-red-400"><DeleteIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <Modal title="إضافة مرشح جديد" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
             <div className="space-y-4 text-brand-text-light">
                <div>
                    <label className="block mb-2 text-sm font-medium">الاستطلاع *</label>
                    <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full p-2.5">
                        <option>اختر الاستطلاع</option>
                        <option>أفضل مطرب</option>
                        <option>أفضل ممثل</option>
                    </select>
                </div>
                 <div>
                    <label className="block mb-2 text-sm font-medium">اسم المرشح (بالعربية) *</label>
                    <input type="text" placeholder="مثال: عمرو دياب" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">اسم المرشح (بالإنجليزية)</label>
                    <input type="text" placeholder="Example: Amr Diab" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                </div>
                 <div>
                    <label className="block mb-2 text-sm font-medium">صورة المرشح</label>
                    <button className="w-full flex items-center justify-center gap-2 p-2.5 bg-brand-secondary border border-brand-secondary/50 rounded-lg hover:bg-brand-secondary/80">
                        <UploadIcon className="w-5 h-5"/>
                        <span>رفع صورة</span>
                    </button>
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium">الوصف</label>
                    <textarea rows={2} placeholder="وصف قصير للمرشح" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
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

export default Candidates;