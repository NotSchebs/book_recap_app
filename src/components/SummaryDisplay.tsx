'use client';

import { BookOpen, Languages } from 'lucide-react';
import { useState } from 'react';

import ReactMarkdown from 'react-markdown';

interface SummaryDisplayProps {
    summary: string;
    isLoading?: boolean;
    bookLanguage?: string;
    onLanguageChange?: (language: 'original' | 'english') => void;
}

export default function SummaryDisplay({ summary, isLoading, bookLanguage, onLanguageChange }: SummaryDisplayProps) {
    const [selectedLanguage, setSelectedLanguage] = useState<'original' | 'english'>('original');

    const handleLanguageToggle = (lang: 'original' | 'english') => {
        setSelectedLanguage(lang);
        if (onLanguageChange) {
            onLanguageChange(lang);
        }
    };

    if (isLoading) {
        return (
            <div className="w-full max-w-2xl mx-auto p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 animate-pulse">
                <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-4 bg-gray-100 dark:bg-slate-600 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 dark:bg-slate-600 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 dark:bg-slate-600 rounded w-5/6"></div>
                </div>
            </div>
        );
    }

    if (!summary) return null;

    const showLanguageToggle = bookLanguage && bookLanguage !== 'en' && bookLanguage !== 'eng';

    return (
        <div className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden">
            <div className="bg-blue-600 p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6" />
                    <h2 className="text-xl font-bold">Your Recap</h2>
                </div>

                {showLanguageToggle && (
                    <div className="flex items-center gap-2 bg-blue-700 rounded-lg p-1">
                        <button
                            onClick={() => handleLanguageToggle('original')}
                            className={`px-3 py-1 text-sm rounded-md transition-all ${selectedLanguage === 'original'
                                ? 'bg-white text-blue-600 font-semibold'
                                : 'text-white hover:bg-blue-600'
                                }`}
                        >
                            Original
                        </button>
                        <button
                            onClick={() => handleLanguageToggle('english')}
                            className={`px-3 py-1 text-sm rounded-md transition-all ${selectedLanguage === 'english'
                                ? 'bg-white text-blue-600 font-semibold'
                                : 'text-white hover:bg-blue-600'
                                }`}
                        >
                            English
                        </button>
                    </div>
                )}
            </div>
            <div className="p-8 prose prose-blue max-w-none dark:prose-invert text-gray-700 dark:text-gray-300 leading-relaxed">
                <ReactMarkdown>
                    {summary}
                </ReactMarkdown>
            </div>
            <div className="bg-gray-50 dark:bg-slate-900 p-4 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-slate-700">
                Spoiler-free summary generated based on your progress
            </div>
        </div>
    );
}
