import React from 'react';
import { DownloadIcon, ChartIcon, PdfIcon } from '../icons/IconCollection';

const topResults = [
    { rank: 1, name: 'عمرو دياب', imageUrl: 'https://i.scdn.co/image/ab6761610000e5eb989ed05a78885b5b8a085d56', poll: 'أفضل مطرب في العام', category: 'موزيكا', votes: '٢٬٨٤٧', percentage: '67.0%', progress: 67 },
    { rank: 2, name: 'محمد حماقي', imageUrl: 'https://i.scdn.co/image/ab6761610000e5ebf89b8a3c0568b6bdf6a9296e', poll: 'أفضل مطرب في العام', category: 'موزيكا', votes: '١٬٢٥٠', percentage: '29.4%', progress: 29.4 },
    { rank: 3, name: 'تامر حسني', imageUrl: 'https://i.scdn.co/image/ab6761610000e5ebc525f2b3e808247c4314c11b', poll: 'أفضل مطرب في العام', category: 'موزيكا', votes: '١٥٣', percentage: '3.6%', progress: 3.6 },
    { rank: 1, name: 'أحمد عز', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Ahmed_Ezz_from_Al_Jazeera_2018.jpg/800px-Ahmed_Ezz_from_Al_Jazeera_2018.jpg', poll: 'أفضل ممثل في العام', category: 'سينما', votes: '٣٬٥٥٦', percentage: '60.9%', progress: 60.9 },
    { rank: 2, name: 'أحمد رمضان', imageUrl: 'https://al-ain.com/images/2022/10/01/141-140220-mohamed-ramadan-song-2.jpeg', poll: 'أفضل ممثل في العام', category: 'سينما', votes: '١٬٩٨٧', percentage: '35.0%', progress: 35.0 },
];

const CategoryStat: React.FC<{category: string, poll: string, votes: string, topCandidate: string}> = ({category, poll, votes, topCandidate}) => (
    <div className="bg-brand-secondary p-4 rounded-lg flex justify-between items-start">
        <div>
            <p className="text-sm text-brand-text-dark">{poll}</p>
            <p className="text-white font-bold text-lg">{category}</p>
            <div className="mt-4">
                <p className="text-xs text-brand-text-dark">الأصوات</p>
                <p className="text-brand-primary font-bold text-xl">{votes}</p>
                 <p className="text-xs text-brand-text-dark mt-1">المتصدر: <span className="font-bold text-white">{topCandidate}</span></p>
            </div>
        </div>
        <ChartIcon className="w-8 h-8 text-brand-primary opacity-50"/>
    </div>
);


const VotingResults: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-white">نتائج التصويت</h2>
                    <p className="text-brand-text-dark">عرض وتحليل نتائج جميع الاستفتاءات</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-opacity">
                        <DownloadIcon className="w-5 h-5" />
                        <span>تصدير CSV</span>
                    </button>
                    <button className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-opacity">
                        <PdfIcon className="w-5 h-5" />
                        <span>تصدير PDF</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <CategoryStat category="موزيكا" poll="أفضل مطرب في العام" votes="٤٬٢٥٠" topCandidate="عمرو دياب" />
                <CategoryStat category="سينما" poll="أفضل ممثل في العام" votes="٩٬٦٧٠" topCandidate="أحمد عز" />
            </div>

            <div className="bg-brand-surface p-8 rounded-lg">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white">نتائج التصويت المفصلة (5 مرشح)</h3>
                    <select className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full md:w-1/4 p-2.5">
                        <option selected>تصنيف حسب الاستطلاع: الكل</option>
                        <option>أفضل مطرب في العام</option>
                        <option>أفضل ممثل في العام</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-right text-brand-text-light">
                        <thead className="text-xs text-brand-text-dark uppercase bg-brand-secondary">
                            <tr>
                                <th scope="col" className="px-6 py-3">الترتيب</th>
                                <th scope="col" className="px-6 py-3">المرشح</th>
                                <th scope="col" className="px-6 py-3">الاستطلاع</th>
                                <th scope="col" className="px-6 py-3">عدد الأصوات</th>
                                <th scope="col" className="px-6 py-3">النسبة المئوية</th>
                                <th scope="col" className="px-6 py-3">التقدم</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topResults.map((result, index) => (
                                <tr key={index} className="border-b border-brand-secondary hover:bg-brand-secondary/50">
                                    <td className="px-6 py-4">
                                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${result.rank === 1 ? 'bg-brand-primary text-black' : 'bg-brand-secondary text-white'}`}>
                                            {result.rank === 1 ? '🥇' : result.rank === 2 ? '🥈' : result.rank === 3 ? '🥉' : result.rank}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-white">
                                        <div className="flex items-center gap-3">
                                            <img src={result.imageUrl} alt={result.name} className="w-10 h-10 rounded-full object-cover"/>
                                            {result.name}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{result.poll}</td>
                                    <td className="px-6 py-4 font-bold text-lg">{result.votes}</td>
                                    <td className="px-6 py-4 font-bold text-lg">{result.percentage}</td>
                                    <td className="px-6 py-4">
                                        <div className="w-full bg-brand-secondary rounded-full h-2.5">
                                            <div className="bg-brand-primary h-2.5 rounded-full" style={{width: `${result.progress}%`}}></div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default VotingResults;