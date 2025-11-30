'use client';

import { BookOpen } from 'lucide-react';

interface SummaryDisplayProps {
    summary: string;
    isLoading?: boolean;
}

export default function SummaryDisplay({ summary, isLoading }: SummaryDisplayProps) {
    if (isLoading) {
        return (
            <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                </div>
            </div>
        );
    }

    if (!summary) return null;

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-blue-600 p-6 text-white flex items-center gap-3">
                <BookOpen className="w-6 h-6" />
                <h2 className="text-xl font-bold">Your Recap</h2>
            </div>
            <div className="p-8 prose prose-blue max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{summary}</p>
            </div>
            <div className="bg-gray-50 p-4 text-center text-sm text-gray-500 border-t border-gray-100">
                Spoiler-free summary generated based on your progress
            </div>
        </div>
    );
}
