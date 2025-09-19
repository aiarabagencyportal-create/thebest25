import React, { useState } from 'react';
import { View } from '../../App';
import CategoriesPage from './CategoriesPage';
import PollPage from './PollPage';

interface PublicLayoutProps {
    setView: (view: View) => void;
}

const mockSponsors = [
    { name: 'Sponsor 1', logoUrl: 'https://i.ibb.co/L6xK9qj/TB-logo.png' },
    { name: 'Sponsor 2', logoUrl: 'https://i.ibb.co/L6xK9qj/TB-logo.png' },
];

const mockPoweredBy = { name: 'Powered By', logoUrl: 'https://i.ibb.co/L6xK9qj/TB-logo.png' };
const mockSettings = {
    primaryColor: '#1e3a8a',
    secondaryColor: '#1a2035'
};


const PublicLayout: React.FC<PublicLayoutProps> = ({ setView }) => {
    const [selectedCategory, setSelectedCategory] = useState<any | null>(null);

    const handleSelectCategory = (category: any) => {
        setSelectedCategory(category);
    };

    const handleGoBack = () => {
        setSelectedCategory(null);
    };

    const backgroundStyle = {
        background: `linear-gradient(145deg, ${mockSettings.primaryColor} 0%, ${mockSettings.secondaryColor} 100%)`
    };

    return (
        <div style={backgroundStyle} className="min-h-screen text-white font-cairo flex flex-col p-4 md:p-8">
            <header className="container mx-auto flex justify-between items-center py-4">
                <img src="https://i.ibb.co/L6xK9qj/TB-logo.png" alt="The Best Logo" className="h-12 bg-white/10 p-1 rounded-md" />
                 <button onClick={() => setView('admin')} className="text-sm font-bold text-brand-primary hover:underline flex items-center gap-2" aria-label="العودة إلى لوحة التحكم">
                    <span>العودة للوحة التحكم</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                </button>
            </header>
            
            <main className="flex-1 container mx-auto py-8">
                {selectedCategory ? (
                    <PollPage category={selectedCategory} onBack={handleGoBack} />
                ) : (
                    <CategoriesPage onSelectCategory={handleSelectCategory} />
                )}
            </main>

            <footer className="container mx-auto text-center mt-12">
                <div className="mb-8">
                    <h3 className="text-sm font-bold tracking-widest text-brand-text-dark uppercase mb-4">Sponsored By</h3>
                    <div className="flex justify-center items-center gap-4">
                        {mockSponsors.map((sponsor, index) => (
                            <img key={index} src={sponsor.logoUrl} alt={sponsor.name} className="h-10 bg-white/10 p-1 rounded-md" />
                        ))}
                    </div>
                </div>
                 <div className="mb-8">
                    <h3 className="text-sm font-bold tracking-widest text-brand-text-dark uppercase mb-4">Powered By</h3>
                    <div className="flex justify-center items-center">
                         <img src={mockPoweredBy.logoUrl} alt={mockPoweredBy.name} className="h-12 bg-white/10 p-1 rounded-md" />
                    </div>
                </div>
                <p className="text-xs text-brand-text-dark">© THE BEST 2025. جميع الحقوق محفوظة.</p>
            </footer>
        </div>
    );
};

export default PublicLayout;