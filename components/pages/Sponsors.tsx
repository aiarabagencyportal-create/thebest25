import React, { useState } from 'react';
import { Sponsor, Status } from '../../types';
import { PlusIcon, EditIcon, DeleteIcon, ArrowUpIcon, ArrowDownIcon, UploadIcon } from '../icons/IconCollection';
import Modal from '../common/Modal';
import Toggle from '../common/Toggle';


const mockSponsors: Sponsor[] = [
    { id: 1, name: 'إيجي ماتش', logoUrl: 'https://cdn.worldvectorlogo.com/logos/egypt-5.svg', website: 'https://egymatch.com', status: Status.Active, order: 1 },
    { id: 2, name: 'الكامش جروب', logoUrl: 'https://media.licdn.com/dms/image/C4D0BAQG0C_pSu30-CQ/company-logo_200_200/0/1655380587289/elkamash_group_logo?e=2147483647&v=beta&t=o3-S-W1h7H8oXy_Z1y8Gq0r3Q6fJ7p8L0p8e3g6Y9jI', website: 'https://elkamashgroup.com', status: Status.Active, order: 2 },
    { id: 3, name: 'كوازار', logoUrl: 'https://quazzar.com/wp-content/uploads/2022/08/Asset-1-8.png', website: 'https://quazzar.com', status: Status.Active, order: 3 },
    { id: 4, name: 'شركة النخبة', logoUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_kUfcfW5-wB_3lY3G8F_q8-y-f-jQ3k_rZ-w-I=s900-c-k-c0x00ffffff-no-rj', website: 'https://elite.com', status: Status.Active, order: 4 },
];

const mockPoweredBy: Sponsor = {
    id: 5, name: 'بودكاست', logoUrl: 'https://cdn-icons-png.flaticon.com/512/3721/3721921.png', website: 'https://podcast.com', status: Status.Active, order: 1
};

const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
    const baseClasses = 'px-3 py-1 text-xs font-bold rounded-full text-black';
    const statusClasses = {
        [Status.Enabled]: 'bg-green-400',
        [Status.Disabled]: 'bg-red-400',
        [Status.Active]: 'bg-yellow-400',
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};


const Sponsors: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    return (
        <>
        <div className="bg-brand-surface p-8 rounded-lg">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white">إدارة الرعاة</h2>
                    <p className="text-brand-text-dark">إضافة وتعديل معلومات الرعاة</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <PlusIcon className="w-5 h-5"/>
                    <span>إضافة راعي جديد</span>
                </button>
            </div>
            
            <div className="overflow-x-auto">
                 <h3 className="text-white font-bold my-4">قائمة الرعاة</h3>
                <table className="w-full text-sm text-right text-brand-text-light">
                    <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                        <tr>
                            <th scope="col" className="px-6 py-3">الشعار</th>
                            <th scope="col" className="px-6 py-3">اسم الراعي</th>
                            <th scope="col" className="px-6 py-3">الموقع</th>
                            <th scope="col" className="px-6 py-3">الحالة</th>
                            <th scope="col" className="px-6 py-3">الترتيب</th>
                            <th scope="col" className="px-6 py-3">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockSponsors.map((sponsor) => (
                            <tr key={sponsor.id} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                <td className="px-6 py-4">
                                    <img className="h-8 bg-white p-1 rounded object-contain" src={sponsor.logoUrl} alt={sponsor.name} />
                                </td>
                                <td className="px-6 py-4 font-medium text-white">{sponsor.name}</td>
                                <td className="px-6 py-4">{sponsor.website}</td>
                                <td className="px-6 py-4"><StatusBadge status={sponsor.status} /></td>
                                <td className="px-6 py-4">{sponsor.order}</td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-4 items-center">
                                        <button className="text-blue-400 hover:text-blue-300"><EditIcon className="w-5 h-5"/></button>
                                        <button className="text-red-500 hover:text-red-400"><DeleteIcon className="w-5 h-5"/></button>
                                        <button className="text-gray-400 hover:text-white"><ArrowUpIcon className="w-5 h-5"/></button>
                                        <button className="text-gray-400 hover:text-white"><ArrowDownIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 <h3 className="text-white font-bold my-4 mt-8 flex items-center gap-2">
                    <StatusBadge status={mockPoweredBy.status} />
                    Powered By
                 </h3>
                 <div className="bg-brand-secondary/50 rounded-lg p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <img className="h-8 bg-white p-1 rounded object-contain" src={mockPoweredBy.logoUrl} alt={mockPoweredBy.name} />
                        <div>
                            <p className="font-bold text-white">{mockPoweredBy.name}</p>
                            <p className="text-sm text-brand-text-dark">{mockPoweredBy.website}</p>
                        </div>
                     </div>
                     <button className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
                        <EditIcon className="w-5 h-5"/>
                        <span>تعديل</span>
                    </button>
                 </div>
            </div>
        </div>
        <Modal title="إضافة راعي جديد" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="space-y-4 text-brand-text-light">
                    <div>
                        <label className="block mb-2 text-sm font-medium">اسم الراعي *</label>
                        <input type="text" placeholder="أدخل اسم الراعي" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium">شعار الراعي (PNG) *</label>
                        <button className="w-full flex items-center justify-center gap-2 p-2.5 bg-brand-secondary border border-brand-secondary/50 rounded-lg hover:bg-brand-secondary/80">
                            <UploadIcon className="w-5 h-5"/>
                            <span>رفع شعار الراعي (PNG)</span>
                        </button>
                    </div>
                     <div>
                        <label className="block mb-2 text-sm font-medium">رابط الموقع</label>
                        <input type="text" placeholder="https://example.com" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <label className="block text-sm font-medium">ترتيب العرض</label>
                        <input type="number" defaultValue="5" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg w-20 p-2.5 text-center" />
                    </div>
                    <div className="flex items-center justify-between">
                        <label className="block text-sm font-medium">نشط</label>
                        <Toggle initial={true} />
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default Sponsors;
