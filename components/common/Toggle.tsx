import React, { useState } from 'react';

interface ToggleProps {
    initial?: boolean;
}

const Toggle: React.FC<ToggleProps> = ({ initial = false }) => {
    const [isOn, setIsOn] = useState(initial);

    return (
        <button
            onClick={() => setIsOn(!isOn)}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-primary ${
                isOn ? 'bg-brand-primary' : 'bg-brand-secondary'
            }`}
        >
            <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                    isOn ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
        </button>
    );
};

export default Toggle;
