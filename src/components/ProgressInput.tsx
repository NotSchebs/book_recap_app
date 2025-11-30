'use client';

import { useState } from 'react';

interface ProgressInputProps {
    onProgressChange: (type: 'page' | 'chapter' | 'percent', value: string) => void;
    maxPages?: number;
}

export default function ProgressInput({ onProgressChange, maxPages }: ProgressInputProps) {
    const [type, setType] = useState<'page' | 'chapter' | 'percent'>('page');
    const [value, setValue] = useState('');
    const [error, setError] = useState('');

    const validateInput = (inputType: 'page' | 'chapter' | 'percent', inputValue: string) => {
        setError('');

        if (!inputValue) return true;

        if (inputType === 'page') {
            const pageNum = parseInt(inputValue);
            if (isNaN(pageNum) || pageNum < 1) {
                setError('Page number must be at least 1');
                return false;
            }
            if (maxPages && pageNum > maxPages) {
                setError(`This book only has ${maxPages} pages`);
                return false;
            }
        }

        if (inputType === 'percent') {
            const percentNum = parseFloat(inputValue);
            if (isNaN(percentNum) || percentNum < 0 || percentNum > 100) {
                setError('Percent must be between 0 and 100');
                return false;
            }
        }

        return true;
    };

    const handleChange = (val: string) => {
        setValue(val);
        if (validateInput(type, val)) {
            onProgressChange(type, val);
        } else {
            onProgressChange(type, ''); // Clear the parent value if invalid
        }
    };

    const handleTypeChange = (newType: 'page' | 'chapter' | 'percent') => {
        setType(newType);
        setValue('');
        setError('');
        onProgressChange(newType, '');
    };

    return (
        <div className="w-full max-w-md mx-auto space-y-4">
            <div className="flex p-1 bg-gray-100 dark:bg-slate-700 rounded-lg">
                <button
                    onClick={() => handleTypeChange('page')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'page' ? 'bg-white dark:bg-slate-600 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100'
                        }`}
                >
                    Page
                </button>
                <button
                    onClick={() => handleTypeChange('chapter')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'chapter' ? 'bg-white dark:bg-slate-600 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100'
                        }`}
                >
                    Chapter
                </button>
                <button
                    onClick={() => handleTypeChange('percent')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'percent' ? 'bg-white dark:bg-slate-600 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100'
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
                    min={type === 'percent' ? '0' : '1'}
                    max={type === 'percent' ? '100' : undefined}
                    step={type === 'percent' ? '0.1' : '1'}
                    className={`w-full p-4 rounded-lg border ${error ? 'border-red-500' : 'border-gray-200 dark:border-slate-600'} bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none text-lg text-center`}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-sm font-medium pointer-events-none">
                    {type === 'page' ? 'Page' : type === 'percent' ? '%' : ''}
                </div>
            </div>

            {error && (
                <p className="text-sm text-red-500 dark:text-red-400 text-center">{error}</p>
            )}

            {type === 'page' && maxPages && !error && (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">This book has {maxPages} pages</p>
            )}
        </div>
    );
}
