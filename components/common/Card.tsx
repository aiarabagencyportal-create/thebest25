
import React from 'react';

interface CardProps {
    title: string;
    value: string | number;
    icon: React.ElementType;
}

const Card: React.FC<CardProps> = ({ title, value, icon: Icon }) => {
    return (
        <div className="bg-brand-surface p-6 rounded-lg flex items-center justify-between">
            <div>
                <p className="text-brand-text-dark text-sm">{title}</p>
                <p className="text-white text-3xl font-bold">{value}</p>
            </div>
            <div className="bg-brand-secondary p-3 rounded-full">
                <Icon className="w-6 h-6 text-brand-primary" />
            </div>
        </div>
    );
};

export default Card;
