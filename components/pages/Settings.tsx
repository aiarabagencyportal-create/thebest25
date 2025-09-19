import React from 'react';
import Toggle from '../common/Toggle';
import { SaveIcon, UploadIcon, SeoIcon, AnalyticsIcon } from '../icons/IconCollection';

const SettingsCard: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
    <div className="bg-brand-surface p-6 rounded-lg">
        <h3 className="text-lg font-bold text-white mb-4 border-b border-brand-secondary pb-2">{title}</h3>
        <div className="space-y-4">{children}</div>
    </div>
);

const InputField: React.FC<{label: string, placeholder?: string, value?: string, type?: string, dir?: 'ltr' | 'rtl'}> = ({label, placeholder, value, type="text", dir="rtl"}) => (
    <div>
        <label className="block mb-2 text-sm font-medium text-brand-text-dark">{label}</label>
        <input type={type} defaultValue={value} placeholder={placeholder} dir={dir} className={`bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5 ${type === 'color' ? 'h-10' : ''}`} />
    </div>
);

const FileUploadButton: React.FC<{label: string}> = ({label}) => (
    <button className="w-full flex items-center justify-center gap-2 p-2.5 bg-brand-secondary border border-brand-secondary/50 rounded-lg hover:bg-brand-secondary/80">
        <UploadIcon className="w-5 h-5"/>
        <span>{label}</span>
    </button>
);


const Settings: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-white">إعدادات الموقع</h2>
                    <p className="text-brand-text-dark">إدارة إعدادات وتخصيص الموقع</p>
                </div>
                <button className="bg-brand-primary text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <SaveIcon className="w-5 h-5"/>
                    <span>حفظ الإعدادات</span>
                </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <SettingsCard title="معلومات الموقع">
                         <InputField label="اسم الموقع" value="THE BEST 2025" />
                         <div>
                            <label className="block mb-2 text-sm font-medium text-brand-text-dark">وصف الموقع</label>
                            <textarea rows={4} defaultValue="منصة التصويت الأفضل في جميع المجالات" className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
                        </div>
                        <InputField label="البريد الإلكتروني للتواصل" value="contact@thebest.com" dir="ltr" />
                    </SettingsCard>
                     <SettingsCard title="روابط التواصل الاجتماعي">
                        <InputField label="فيسبوك" value="https://facebook.com/yourpage" dir="ltr"/>
                        <InputField label="تويتر" value="https://twitter.com/yourhandle" dir="ltr"/>
                        <InputField label="انستجرام" value="https://instagram.com/yourhandle" dir="ltr"/>
                        <InputField label="يوتيوب" value="https://youtube.com/yourchannel" dir="ltr"/>
                    </SettingsCard>
                     <SettingsCard title="تحسين محركات البحث والتحليلات (SEO & Analytics)">
                         <InputField label="عنوان ميتا للموقع (Meta Title)" value="The Best 2025 - منصة التصويت الأفضل" />
                         <div>
                            <label className="block mb-2 text-sm font-medium text-brand-text-dark">وصف ميتا للموقع (Meta Description)</label>
                            <textarea rows={3} defaultValue="شارك في أكبر استفتاء لاختيار الأفضل في مجالات الفن والرياضة والمجتمع." className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
                        </div>
                        <InputField label="معرف تتبع Google Analytics" placeholder="UA-XXXXXXXXX-X" dir="ltr" />
                        <InputField label="معرف Google Tag Manager" placeholder="GTM-XXXXXXX" dir="ltr" />
                        <div className="flex gap-4">
                             <button className="flex-1 bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <SeoIcon className="w-5 h-5"/>
                                <span>إدارة Robots.txt</span>
                            </button>
                             <button className="flex-1 bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                <AnalyticsIcon className="w-5 h-5"/>
                                <span>توليد Sitemap.xml</span>
                            </button>
                        </div>
                    </SettingsCard>
                </div>

                <div className="space-y-6">
                     <SettingsCard title="الشعار والهوية">
                        <div className="text-center">
                            <img src="https://i.ibb.co/L6xK9qj/TB-logo.png" alt="logo" className="mx-auto h-16 bg-white p-2 rounded-lg mb-2"/>
                            <FileUploadButton label="رفع شعار جديد (PNG)"/>
                        </div>
                        <FileUploadButton label="رفع أيقونة الموقع (Favicon)"/>
                        <div className="grid grid-cols-2 gap-4">
                             <InputField label="اللون الأساسي" type="color" value="#ffd700" />
                             <InputField label="اللون الثانوي" type="color" value="#1e3a8a" />
                        </div>
                        <p className="text-xs text-brand-text-dark">هذه الألوان ستستخدم في خلفية الواجهة العامة للموقع.</p>
                    </SettingsCard>
                     <SettingsCard title="إعدادات التصويت">
                        <div className="flex justify-between items-center">
                            <label className="font-medium text-brand-text-dark">السماح بتصويت واحد فقط</label>
                            <Toggle initial={true} />
                        </div>
                        <p className="text-xs text-brand-text-dark -mt-2">تقييد التصويت مرة واحدة لكل فئة بناءً على IP والمتصفح.</p>
                        <InputField label="تاريخ بداية التصويت العام" type="datetime-local" />
                        <InputField label="تاريخ نهاية التصويت العام" type="datetime-local" />
                    </SettingsCard>
                     <SettingsCard title="وضع الصيانة">
                        <div className="flex justify-between items-center">
                            <label className="font-medium text-brand-text-dark">تفعيل وضع الصيانة</label>
                            <Toggle />
                        </div>
                        <p className="text-xs text-brand-text-dark -mt-2">عند التفعيل، سيتم إيقاف التصويت وإظهار رسالة صيانة للزوار.</p>
                         <div>
                            <label className="block mb-2 text-sm font-medium text-brand-text-dark">رسالة الصيانة</label>
                            <textarea rows={3} defaultValue="نحن نقوم ببعض التحديثات، سنعود قريباً." className="bg-brand-secondary border border-brand-secondary/50 text-white text-sm rounded-lg block w-full p-2.5"></textarea>
                        </div>
                    </SettingsCard>
                </div>
            </div>
        </div>
    );
};

export default Settings;