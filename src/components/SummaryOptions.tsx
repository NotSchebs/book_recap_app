'use client';

import { AlignLeft, AlignCenter, AlignJustify } from 'lucide-react';

export type SummaryLength = 'short' | 'medium' | 'detailed';

interface SummaryOptionsProps {
    selected: SummaryLength;
    onSelect: (length: SummaryLength) => void;
}

export default function SummaryOptions({ selected, onSelect }: SummaryOptionsProps) {
    const options: { id: SummaryLength; label: string; icon: any; desc: string }[] = [
        { id: 'short', label: 'Short', icon: AlignLeft, desc: 'Quick overview' },
        { id: 'medium', label: 'Medium', icon: AlignCenter, desc: 'Key events' },
        { id: 'detailed', label: 'Detailed', icon: AlignJustify, desc: 'In-depth recap' },
    ];

    return (
        <div className="grid grid-cols-3 gap-4 w-full max-w-md mx-auto">
            {options.map((option) => {
                const Icon = option.icon;
                const isSelected = selected === option.id;
                return (
                    <button
                        key={option.id}
                        onClick={() => onSelect(option.id)}
                        className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${isSelected
                                ? 'border-blue-600 bg-blue-50 text-blue-700'
                                : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200 hover:bg-gray-50'
                            }`}
                    >
                        <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className="font-semibold text-sm">{option.label}</span>
                        <span className={`text-xs mt-1 ${isSelected ? 'text-blue-500' : 'text-gray-400'}`}>
                            {option.desc}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
