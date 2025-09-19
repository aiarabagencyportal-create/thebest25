import React from 'react';
import { DownloadIcon, UploadIcon, PollsIcon, CandidatesIcon } from '../icons/IconCollection';

const ImportCard: React.FC<{title: string, icon: React.ElementType}> = ({title, icon: Icon}) => (
    <div className="bg-brand-surface p-6 rounded-lg text-center">
        <Icon className="w-12 h-12 mx-auto text-brand-primary mb-4"/>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-brand-text-dark mb-4">قم بتحميل نموذج CSV لملء البيانات المطلوبة. يجب حفظ الملف بترميز UTF-8 لدعم الحروف العربية بشكل صحيح.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="flex-1 bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <DownloadIcon className="w-5 h-5"/>
                <span>تحميل النموذج</span>
            </button>
            <button className="flex-1 bg-brand-primary hover:opacity-90 text-black font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <UploadIcon className="w-5 h-5"/>
                <span>اختيار ملف CSV</span>
            </button>
        </div>
    </div>
);


const ImportExport: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white">استيراد البيانات</h2>
                <p className="text-brand-text-dark">استيراد الفئات والمرشحين من ملفات CSV</p>
            </div>

            <div className="bg-brand-surface p-6 rounded-lg">
                <h3 className="text-lg font-bold text-white mb-2">تعليمات هامة للنص العربي في ملفات CSV:</h3>
                <ul className="list-disc list-inside text-brand-text-light space-y-1 text-sm">
                    <li>النموذج مشفر بترميز UTF-8 مع BOM للنص العربي.</li>
                    <li>لفتح الملف بشكل صحيح في Excel، استخدم "البيانات" -> "استيراد من نص/CSV" -> اختر ترميز "UTF-8".</li>
                    <li>يمكنك أيضاً استخدام Google Sheets أو LibreOffice Calc لغرض أفضل للنص العربي.</li>
                    <li>تأكد من حفظ ملفاتك بنفس الترميز عند التعديل.</li>
                </ul>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ImportCard title="استيراد الفئات" icon={PollsIcon} />
                <ImportCard title="استيراد المرشحين" icon={CandidatesIcon} />
            </div>
        </div>
    );
};

export default ImportExport;
