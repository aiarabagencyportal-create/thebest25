import React from 'react';

interface CategoriesPageProps {
    onSelectCategory: (category: any) => void;
}

const categories = [
    { title: 'رياضة', description: 'أفضل اللاعبين والرياضيين' },
    { title: 'سينما', description: 'أفضل الممثلين والأفلام' },
    { title: 'موزيكا', description: 'أفضل الفنانين والمطربين' },
    { title: 'دراما', description: 'أفضل المسلسلات والبرامج' },
];

const CategoryCard: React.FC<{title: string, description: string, onClick: () => void}> = ({ title, description, onClick }) => (
    <button 
        onClick={onClick}
        className="bg-cover bg-center rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300" 
        style={{backgroundImage: 'url(https://i.ibb.co/3kZ5j6p/card-bg.png)'}}
    >
        <div className="bg-black bg-opacity-40 p-8 h-full flex flex-col justify-between items-center text-center">
            <div>
                 <img src="https://i.ibb.co/L6xK9qj/TB-logo.png" alt="Logo" className="h-10 mx-auto mb-4"/>
                 <div className="space-x-1">
                    {['رياضة', 'سينما', 'موزيكا', 'دراما', 'راديو', 'اونلاين'].map(tag => (
                        <span key={tag} className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded">{tag}</span>
                    ))}
                 </div>
            </div>
            <div className="mt-8">
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="text-brand-text-dark mt-1">{description}</p>
            </div>
        </div>
    </button>
);

const CategoriesPage: React.FC<CategoriesPageProps> = ({ onSelectCategory }) => {
    return (
        <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">اختر فئة التصويت</h1>
            <p className="text-brand-text-dark mb-12">شارك في اختيار الأفضل في كل المجالات</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {categories.map((cat, index) => (
                    <CategoryCard 
                        key={index} 
                        title={cat.title} 
                        description={cat.description}
                        onClick={() => onSelectCategory(cat)}
                    />
                ))}
            </div>
        </div>
    );
};

export default CategoriesPage;
