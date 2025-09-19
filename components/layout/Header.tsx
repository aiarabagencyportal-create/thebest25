import React from 'react';
import { UserIcon, EyeIcon, LogoutIcon } from '../icons/IconCollection';
import { View } from '../../App';

interface HeaderProps {
    setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
    return (
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold text-white">THE BEST</h1>
                <p className="text-brand-text-dark">لوحة التحكم الإدارية</p>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                    <div className="p-2 bg-brand-surface rounded-full">
                        <UserIcon className="w-5 h-5 text-brand-text-light" />
                    </div>
                    <div>
                        <span className="font-bold text-white">مدير عام</span>
                        <div className="flex items-center gap-1">
                            <span className="px-2 py-0.5 bg-brand-primary text-black text-xs font-bold rounded">super_admin</span>
                        </div>
                    </div>
                </div>
                <button 
                    onClick={() => setView('public')}
                    className="flex items-center gap-2 bg-brand-secondary hover:bg-opacity-80 text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors">
                    <EyeIcon className="w-5 h-5"/>
                    <span>معاينة الموقع</span>
                </button>
                <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 px-4 rounded-lg transition-colors">
                    <LogoutIcon className="w-5 h-5" />
                    <span>تسجيل الخروج</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
