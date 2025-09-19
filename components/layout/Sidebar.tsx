import React from 'react';
import { Page } from '../../App';
import { 
    DashboardIcon, SystemIcon, CategoryIcon, PollsIcon, 
    CandidatesIcon, SponsorsIcon, DataIcon, VotingResultsIcon, 
    VotesIcon, UsersIcon, SettingsIcon, ImportExportIcon, 
    MaintenanceIcon, MessagesIcon, LogsIcon, LovableIcon 
} from '../icons/IconCollection';

interface SidebarProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

const navItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: DashboardIcon },
    { id: 'system', label: 'أخبار النظام', icon: SystemIcon },
    { id: 'categories', label: 'إدارة الفئات', icon: CategoryIcon },
    { id: 'polls', label: 'إدارة الاستفتاءات', icon: PollsIcon },
    { id: 'candidates', label: 'إدارة المرشحين', icon: CandidatesIcon },
    { id: 'sponsors', label: 'إدارة الرعاة', icon: SponsorsIcon },
    { id: 'cache', label: 'إدارة البيانات', icon: DataIcon },
    { id: 'voting-results', label: 'نتائج التصويت', icon: VotingResultsIcon },
    { id: 'votes', label: 'إدارة الأصوات', icon: VotesIcon },
    { id: 'users', label: 'إدارة المستخدمين', icon: UsersIcon },
    { id: 'settings', label: 'إعدادات الموقع', icon: SettingsIcon },
    { id: 'import-export', label: 'إستيراد البيانات', icon: ImportExportIcon },
    { id: 'maintenance', label: 'وضع الصيانة', icon: MaintenanceIcon },
    { id: 'messages', label: 'رسائل التواصل', icon: MessagesIcon },
    { id: 'logs', label: 'سجل العمليات', icon: LogsIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
    return (
        <aside className="w-64 bg-brand-surface p-6 flex flex-col h-full shadow-lg">
            <div className="mb-8">
                <h2 className="text-white text-lg font-bold border-b-2 border-brand-primary pb-2">القائمة الرئيسية</h2>
            </div>
            <nav className="flex-1 overflow-y-auto -mr-3 pr-3">
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setCurrentPage(item.id as Page);
                                }}
                                className={`flex items-center gap-3 p-3 rounded-lg text-sm font-bold transition-colors ${
                                    currentPage === item.id
                                        ? 'bg-brand-primary text-black'
                                        : 'text-brand-text-light hover:bg-brand-secondary'
                                }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="mt-auto text-center text-xs text-brand-text-dark">
                <a href="#" className="flex items-center justify-center gap-1 hover:text-brand-primary">
                    <LovableIcon className="w-4 h-4" />
                    <span>Lovable</span>
                    <span className="font-bold">Edit with X</span>
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
