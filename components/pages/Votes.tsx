import React from 'react';
import { EditIcon, CheckCircleIcon, ResetIcon, DeleteIcon } from '../icons/IconCollection';

const candidatesWithVotes = [
    { name: 'عمرو دياب', poll: 'أفضل مطرب', votes: '١٠٬٠٠٠', lastVote: '03:17 19/09/2025' },
    { name: 'أغنية العام', poll: 'أفضل أغنية', votes: '١', lastVote: '03:17 19/09/2025' },
    { name: 'أغنية شعبية', poll: 'أفضل أغنية شعبية', votes: '٠', lastVote: '-' },
    { name: 'أحمد عز', poll: 'استطلاع غير محدد', votes: '٤', lastVote: '-' },
];

const Votes: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-white">إدارة الأصوات</h2>
                    <p className="text-brand-text-dark">تعديل وإدارة أصوات التصويت</p>
                </div>
                <button className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-opacity">
                    <ResetIcon className="w-5 h-5"/>
                    <span>إعادة تعيين جميع الأصوات</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {candidatesWithVotes.map((candidate, index) => (
                    <div key={index} className="bg-brand-surface p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-white">{candidate.name}</h3>
                            <CheckCircleIcon className="w-6 h-6 text-green-400"/>
                        </div>
                        <p className="text-sm text-brand-text-dark">{candidate.poll}</p>
                        <div className="my-4">
                            <p className="text-xs text-brand-text-dark">الأصوات:</p>
                            <p className="text-2xl font-bold text-white">{candidate.votes}</p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-brand-text-dark">
                            <span>آخر صوت:</span>
                            <span>{candidate.lastVote}</span>
                        </div>
                        <button className="w-full mt-4 bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                            <EditIcon className="w-4 h-4"/>
                            <span>تعديل العدد</span>
                        </button>
                    </div>
                ))}
            </div>

            <div className="bg-brand-surface p-8 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-4">سجل الأصوات الفردية (0 صوت)</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-right text-brand-text-light">
                        <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                            <tr>
                                <th scope="col" className="px-6 py-3">المرشح</th>
                                <th scope="col" className="px-6 py-3">الاستطلاع</th>
                                <th scope="col" className="px-6 py-3">تاريخ التصويت</th>
                                <th scope="col" className="px-6 py-3">عنوان IP</th>
                                <th scope="col" className="px-6 py-3">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan={5} className="text-center py-10">
                                    <div className="flex flex-col items-center justify-center text-brand-text-dark">
                                        <CheckCircleIcon className="w-16 h-16 opacity-50 mb-4"/>
                                        <p className="font-bold">لا توجد أصوات حالياً</p>
                                        <p className="text-sm">ستظهر الأصوات هنا بمجرد بدء التصويت.</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Votes;
