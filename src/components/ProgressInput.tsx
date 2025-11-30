'use client';

import { useState } from 'react';

interface ProgressInputProps {
    onProgressChange: (type: 'page' | 'chapter' | 'percent', value: string) => void;
}

export default function ProgressInput({ onProgressChange }: ProgressInputProps) {
    const [type, setType] = useState<'page' | 'chapter' | 'percent'>('page');
    const [value, setValue] = useState('');

    const handleChange = (val: string) => {
        setValue(val);
        onProgressChange(type, val);
    };

    const handleTypeChange = (newType: 'page' | 'chapter' | 'percent') => {
        setType(newType);
        setValue(''); // Clear value when switching types
        onProgressChange(newType, '');
    };

    return (
        <div className="w-full max-w-md mx-auto space-y-4">
            <div className="flex p-1 bg-gray-100 rounded-lg">
                <button
                    onClick={() => handleTypeChange('page')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'page' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    Page
                </button>
                <button
                    onClick={() => handleTypeChange('chapter')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'chapter' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    Chapter
                </button>
                <button
                    onClick={() => handleTypeChange('percent')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'percent' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    Percent
                </button>
            </div>

            <div className="relative">
                <input
                    type={type === 'chapter' ? 'text' : 'number'}
                    value={value}
                    onChange={(e) => handleChange(e.target.value)}
                    placeholder={
                        type === 'page' ? 'e.g. 320' :
                            type === 'chapter' ? 'e.g. Chapter 5' :
                                'e.g. 45'
                    }
                    className="w-full p-4 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-lg text-center"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium pointer-events-none">
                    {type === 'page' ? 'Page' : type === 'percent' ? '%' : ''}
                </div>
            </div>
        </div>
    );
}
