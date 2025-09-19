import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Dashboard from './components/pages/Dashboard';
import Categories from './components/pages/Categories';
import Candidates from './components/pages/Candidates';
import Sponsors from './components/pages/Sponsors';
import Polls from './components/pages/Polls';
import SystemStatus from './components/pages/SystemStatus';
import VotingResults from './components/pages/VotingResults';
import Votes from './components/pages/Votes';
import Users from './components/pages/Users';
import Settings from './components/pages/Settings';
import ImportExport from './components/pages/ImportExport';
import CacheManagement from './components/pages/CacheManagement';
import PublicLayout from './components/public/PublicLayout';

export type Page = 
    'dashboard' | 'system' | 'categories' | 'polls' | 'candidates' | 'sponsors' | 
    'voting-results' | 'votes' | 'users' | 'settings' | 'import-export' | 'cache';

export type View = 'admin' | 'public';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('voting-results');
    const [view, setView] = useState<View>('admin');

    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard': return <Dashboard />;
            case 'categories': return <Categories />;
            case 'candidates': return <Candidates />;
            case 'sponsors': return <Sponsors />;
            case 'polls': return <Polls />;
            case 'system': return <SystemStatus />;
            case 'voting-results': return <VotingResults />;
            case 'votes': return <Votes />;
            case 'users': return <Users />;
            case 'settings': return <Settings />;
            case 'import-export': return <ImportExport />;
            case 'cache': return <CacheManagement />;
            default: return <VotingResults />;
        }
    };

    if (view === 'public') {
        return <PublicLayout setView={setView} />;
    }

    return (
        <Layout 
            currentPage={currentPage} 
            setCurrentPage={setCurrentPage}
            setView={setView}
        >
            {renderPage()}
        </Layout>
    );
};

export default App;
