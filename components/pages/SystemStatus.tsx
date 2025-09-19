
import React from 'react';
import { CheckCircleIcon, UserCircleIcon, PowerIcon } from '../icons/IconCollection';

const StatusCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <div className="bg-brand-secondary p-4 rounded-lg flex justify-between items-center">
        <div>
            <p className="font-bold text-white">{title}</p>
            <p className="text-sm text-brand-text-dark">{description}</p>
        </div>
        <CheckCircleIcon className="w-8 h-8 text-green-400"/>
    </div>
);

const SystemStatus: React.FC = () => {
    const diagnosticInfo = `{
  "user": {
    "id": 1,
    "username": "superadmin",
    "email": "admin@thebest.com",
    "role": "مدير عام",
    "full_name": "...",
    "hasToken": true,
    "isLoading": false,
    "path": "/dashboard",
    "hasAdminAccess": true
  }
}`;

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-xl font-bold text-white">اختبار النظام</h2>
                <p className="text-brand-text-dark">صفحة اختبار للتأكد من عمل جميع المكونات</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-surface p-6 rounded-lg">
                    <h3 className="text-lg font-bold text-white mb-4 border-b border-brand-secondary pb-2">حالة المصادقة</h3>
                    <div className="flex items-center gap-4 mb-4">
                        <UserCircleIcon className="w-16 h-16 text-brand-primary"/>
                        <div>
                            <p className="text-white font-bold text-xl">superadmin</p>
                            <p className="text-brand-text-dark">admin@thebest.com</p>
                            <span className="px-2 py-0.5 bg-brand-primary text-black text-xs font-bold rounded mt-1 inline-block">مدير عام</span>
                        </div>
                    </div>
                     <p className="text-brand-text-dark text-xs break-all mb-4">الرمز المميز: ...mock-jwt-token-17573</p>
                    <div className="flex gap-4">
                        <button className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-red-700 w-full justify-center">
                            <PowerIcon className="w-5 h-5"/>
                            <span>تسجيل الخروج</span>
                        </button>
                        <button className="bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg w-full hover:bg-opacity-80">إعادة تحميل الصفحة</button>
                    </div>
                </div>

                <div className="bg-brand-surface p-6 rounded-lg">
                    <h3 className="text-lg font-bold text-white mb-4 border-b border-brand-secondary pb-2">حالة النظام</h3>
                    <div className="space-y-4">
                        <StatusCard title="Admin UI" description="يعمل بشكل صحيح"/>
                        <StatusCard title="UI Components" description="يعمل بشكل صحيح"/>
                        <StatusCard title="Mock API" description="يعمل في وضع التجريب"/>
                    </div>
                </div>
            </div>

            <div className="bg-brand-surface p-6 rounded-lg mt-6">
                <h3 className="text-lg font-bold text-white mb-4 border-b border-brand-secondary pb-2">معلومات التشخيص</h3>
                <pre className="bg-black/20 text-sm text-cyan-300 p-4 rounded-md overflow-x-auto" dir="ltr">
                    <code>
                        {diagnosticInfo}
                    </code>
                </pre>
            </div>
        </div>
    );
};

export default SystemStatus;
