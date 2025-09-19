import React from 'react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: React.ReactNode;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
        >
            <div 
                className="bg-brand-surface text-brand-text-light rounded-lg shadow-xl w-full max-w-sm"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 text-center">
                    <h3 id="confirm-modal-title" className="text-xl font-bold text-white mb-2">{title}</h3>
                    <div className="text-brand-text-dark mb-6">{message}</div>
                    <div className="flex justify-center gap-4">
                        <button 
                            onClick={onClose} 
                            className="flex-1 bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-5 rounded-lg transition-colors"
                        >
                            إلغاء
                        </button>
                        <button 
                            onClick={onConfirm} 
                            className="flex-1 bg-brand-primary text-black font-bold py-2 px-5 rounded-lg transition-colors hover:opacity-90"
                        >
                            تأكيد
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;