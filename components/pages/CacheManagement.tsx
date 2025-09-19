import React from 'react';
import { WarningIcon, RefreshIcon, SyncIcon, TrashIcon } from '../icons/IconCollection';

const CacheInfoItem: React.FC<{label: string, value: string, items: number}> = ({ label, value, items }) => (
    <li className="flex justify-between items-center py-2 border-b border-brand-secondary/50">
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <span className="text-white">{label}</span>
        </div>
        <div className="text-right">
            <span className="text-brand-text-dark text-sm">{items} عنصر</span>
            <span className="text-white font-mono ml-4">{value}</span>
        </div>
    </li>
);

const CacheManagement: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-white">إدارة الكاش والبيانات</h2>
                <p className="text-brand-text-dark">إدارة البيانات المحفوظة ومزامنة التغييرات</p>
            </div>
            
            <div className="bg-yellow-900/50 border border-yellow-400 text-yellow-300 px-4 py-3 rounded-lg flex items-start gap-3">
                <WarningIcon className="w-6 h-6 flex-shrink-0 mt-1"/>
                <div>
                    <h4 className="font-bold">تنبيه مهم</h4>
                    <p className="text-sm">مسح الكاش سيحذف جميع البيانات المدخلة ويعيد الموقع للإعدادات الافتراضية. تأكد من حفظ أي بيانات مهمة قبل المسح.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-surface p-6 rounded-lg">
                    <h3 className="text-lg font-bold text-white mb-4">معلومات الكاش</h3>
                    <div className="bg-brand-secondary/50 p-4 rounded-lg mb-4">
                        <p className="text-sm text-brand-text-dark">إجمالي حجم الكاش</p>
                        <p className="text-2xl font-bold text-white font-mono">KB 1947.15</p>
                    </div>
                    <ul>
                        <CacheInfoItem label="إعدادات الموقع" items={1} value="KB 101.32" />
                        <CacheInfoItem label="الرعاة" items={4} value="KB 152.64" />
                        <CacheInfoItem label="الفئات" items={10} value="KB 548.37" />
                        <CacheInfoItem label="الأقسام الفرعية" items={0} value="KB 0.00" />
                        <CacheInfoItem label="المرشحين" items={4} value="KB 1144.82" />
                    </ul>
                </div>
                
                <div className="space-y-6">
                    <div className="bg-brand-surface p-6 rounded-lg">
                        <h3 className="text-lg font-bold text-white mb-4">إجراءات الكاش</h3>
                        <div className="space-y-3">
                             <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <RefreshIcon className="w-5 h-5"/>
                                <span>تحديث البيانات</span>
                            </button>
                             <button className="w-full bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <SyncIcon className="w-5 h-5"/>
                                <span>مزامنة مع الموقع الرئيسي</span>
                            </button>
                             <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <TrashIcon className="w-5 h-5"/>
                                <span>مسح جميع البيانات</span>
                            </button>
                        </div>
                    </div>
                     <div className="bg-brand-surface p-6 rounded-lg">
                        <h3 className="text-lg font-bold text-white mb-4">إرشادات الاستخدام</h3>
                        <div className="text-sm space-y-2 text-brand-text-dark">
                            <p><strong className="text-white">تحديث البيانات:</strong> يحذف بيانات الكاش المحلي ويعيد تحميلها من الخادم.</p>
                            <p><strong className="text-white">مزامنة مع الموقع:</strong> يرسل التعديلات المحلية إلى الموقع الرئيسي المعروض للزوار.</p>
                            <p><strong className="text-white">حل مشاكل العرض:</strong> إذا لم تظهر الصور أو البيانات، جرب "مزامنة مع الموقع" أولاً.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CacheManagement;
