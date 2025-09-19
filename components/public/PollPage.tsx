import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon } from '../icons/IconCollection';
import ConfirmationModal from '../common/ConfirmationModal';

interface PollPageProps {
    category: { id: number, title: string, description: string };
    onBack: () => void;
}

const candidates = [
    { id: 1, name: 'محمد حمدي', imageUrl: 'https://i.ibb.co/L6xK9qj/TB-logo.png' },
    { id: 2, name: 'عمرو دياب', imageUrl: 'https://i.ibb.co/L6xK9qj/TB-logo.png' },
];

const CandidateCard: React.FC<{name: string, imageUrl: string, onVote: () => void, hasVoted: boolean}> = ({ name, imageUrl, onVote, hasVoted }) => (
     <div className="bg-cover bg-center rounded-xl overflow-hidden shadow-lg" style={{backgroundImage: 'url(https://i.ibb.co/3kZ5j6p/card-bg.png)'}}>
        <div className="bg-black bg-opacity-40 p-6 h-full flex flex-col justify-between items-center text-center">
            <div>
                 <img src="https://i.ibb.co/L6xK9qj/TB-logo.png" alt="Logo" className="h-10 mx-auto mb-4"/>
                 <div className="space-x-1">
                    {['رياضة', 'سينما', 'موزيكا', 'دراما', 'راديو', 'اونلاين'].map(tag => (
                        <span key={tag} className="bg-white/10 text-white text-xs font-bold px-2 py-1 rounded">{tag}</span>
                    ))}
                 </div>
                 <div className="text-xs mt-4 text-brand-text-dark space-x-2">
                    <span>SPONSOR BY <strong className="text-white">K</strong> <strong className="text-white">ZZ</strong></span>
                 </div>
            </div>
            <div className="mt-6 w-full">
                <p className="text-xl font-bold mb-4">{name}</p>
                <button 
                    onClick={onVote}
                    disabled={hasVoted}
                    className={`w-full font-bold py-3 rounded-lg transition-opacity ${
                        hasVoted 
                        ? 'bg-green-600 text-white cursor-not-allowed' 
                        : 'bg-brand-primary text-black hover:opacity-90'
                    }`}
                >
                    {hasVoted ? 'تم التصويت' : 'تصويت'}
                </button>
            </div>
        </div>
    </div>
);


const PollPage: React.FC<PollPageProps> = ({ category, onBack }) => {
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
    const [votedCandidateId, setVotedCandidateId] = useState<number | null>(null);

    const voteStorageKey = `voted_category_${category.id}`;

    useEffect(() => {
        const previouslyVoted = localStorage.getItem(voteStorageKey);
        if (previouslyVoted) {
            setVotedCandidateId(parseInt(previouslyVoted, 10));
        }
    }, [voteStorageKey]);

    const handleVoteClick = (candidate: any) => {
        if (votedCandidateId) return;
        setSelectedCandidate(candidate);
        setIsConfirmModalOpen(true);
    };

    const handleConfirmVote = () => {
        if (!selectedCandidate) return;
        localStorage.setItem(voteStorageKey, selectedCandidate.id.toString());
        setVotedCandidateId(selectedCandidate.id);
        setIsConfirmModalOpen(false);
        setSelectedCandidate(null);
    };

    return (
        <div>
            <div className="text-center mb-12">
                 <div className="flex justify-center items-center gap-4 mb-4">
                    <button onClick={onBack} className="text-brand-text-dark hover:text-white" aria-label="Go back to categories">
                        <ChevronLeftIcon className="w-6 h-6"/>
                    </button>
                    <div className="space-x-2">
                        <span className="bg-white/10 text-white text-sm font-bold px-3 py-1.5 rounded-lg">أفضل فئة</span>
                        <span className="bg-brand-primary text-black text-sm font-bold px-3 py-1.5 rounded-lg">{category.title}</span>
                    </div>
                </div>
                <h1 className="text-4xl font-bold">{category.title}</h1>
                <p className="text-brand-text-dark mt-2">{category.description}</p>
                 {votedCandidateId && <p className="mt-4 text-green-400 font-bold">شكراً لك، تم تسجيل صوتك بنجاح!</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {candidates.map((candidate) => (
                    <CandidateCard 
                        key={candidate.id} 
                        name={candidate.name} 
                        imageUrl={candidate.imageUrl}
                        onVote={() => handleVoteClick(candidate)}
                        hasVoted={votedCandidateId !== null}
                    />
                ))}
            </div>
            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmVote}
                title="تأكيد التصويت"
                message={<>هل أنت متأكد أنك تريد التصويت لـ <strong className="text-white">{selectedCandidate?.name}</strong>؟<br/><small>لا يمكنك تغيير صوتك لاحقاً.</small></>}
            />
        </div>
    );
};

export default PollPage;