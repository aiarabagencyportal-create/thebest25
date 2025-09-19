
import React from 'react';
import Card from '../common/Card';
import { VotesIcon, CandidatesIcon, PollsIcon, CategoryIcon, ChartIcon, AddCandidateIcon, AddCategoryIcon } from '../icons/IconCollection';

const Dashboard: React.FC = () => {
    return (
        <div>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">مرحباً بك، مدير عام</h2>
                <p className="text-brand-text-dark">هنا يمكنك إدارة جميع جوانب منصة "الأفضل"</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card title="إجمالي الأصوات" value="١٠,٠٠٠" icon={VotesIcon} />
                <Card title="إجمالي المرشحين" value="4" icon={CandidatesIcon} />
                <Card title="إجمالي الاستفتاءات" value="8" icon={PollsIcon} />
                <Card title="إجمالي الفئات" value="9" icon={CategoryIcon} />
            </div>

            <div>
                <h3 className="text-xl font-bold text-white mb-4">الإجراءات السريعة</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <button className="bg-brand-primary text-black font-bold p-6 rounded-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                        <ChartIcon className="w-6 h-6"/>
                        <span>عرض النتائج</span>
                    </button>
                    <button className="bg-brand-primary text-black font-bold p-6 rounded-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                        <AddCandidateIcon className="w-6 h-6"/>
                        <span>إضافة مرشح جديد</span>
                    </button>
                    <button className="bg-brand-primary text-black font-bold p-6 rounded-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                        <AddCategoryIcon className="w-6 h-6"/>
                        <span>إضافة فئة جديدة</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
