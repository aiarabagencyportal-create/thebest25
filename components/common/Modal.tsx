import React from 'react';
import { CloseIcon } from '../icons/IconCollection';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div 
                className="bg-brand-surface text-brand-text-light rounded-lg shadow-xl w-full max-w-md mx-4"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-brand-secondary">
                    <h3 id="modal-title" className="text-lg font-bold text-white">{title}</h3>
                    <button 
                        onClick={onClose} 
                        className="text-brand-text-dark hover:text-white transition-colors"
                        aria-label="Close modal"
                    >
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
                <div className="flex justify-end items-center p-4 border-t border-brand-secondary gap-3">
                    <button 
                        onClick={onClose} 
                        className="bg-brand-secondary hover:bg-opacity-80 text-white font-bold py-2 px-5 rounded-lg transition-colors flex items-center gap-2"
                    >
                         <CloseIcon className="w-5 h-5"/>
                        إلغاء
                    </button>
                    <button 
                        className="bg-brand-primary text-black font-bold py-2 px-5 rounded-lg transition-colors flex items-center gap-2 hover:opacity-90"
                    >
                        حفظ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
