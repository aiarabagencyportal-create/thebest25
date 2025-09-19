import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Page, View } from '../../App';

interface LayoutProps {
    children: React.ReactNode;
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    setView: (view: View) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage, setView }) => {
    return (
        <div className="flex h-screen bg-brand-bg text-brand-text-light">
            <main className="flex-1 overflow-y-auto p-8">
                <Header setView={setView} />
                {children}
            </main>
            <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </div>
    );
};

export default Layout;
