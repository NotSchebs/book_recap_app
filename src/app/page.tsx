'use client';

import { useState } from 'react';
import { BookOpen, Sparkles, ChevronRight, Check, ArrowLeft } from 'lucide-react';
import BookSearch from '@/components/BookSearch';
import ProgressInput from '@/components/ProgressInput';
import SummaryOptions, { SummaryLength } from '@/components/SummaryOptions';
import SummaryDisplay from '@/components/SummaryDisplay';
import { ThemeToggle } from '@/components/ThemeToggle';

interface BookData {
  id: string;
  title: string;
  authors: string[];
  thumbnail?: string;
  pageCount?: number;
  language?: string;
}

export default function Home() {
  const [step, setStep] = useState<number>(1);
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [progress, setProgress] = useState<{ type: 'page' | 'chapter' | 'percent'; value: string }>({ type: 'page', value: '' });
  const [summaryLength, setSummaryLength] = useState<SummaryLength>('medium');
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [summaryLanguage, setSummaryLanguage] = useState<'original' | 'english'>('original');

  const handleBookSelect = (book: BookData) => {
    setSelectedBook(book);
    setStep(2);
  };

  const handleProgressChange = (type: 'page' | 'chapter' | 'percent', value: string) => {
    setProgress({ type, value });
  };

  const handleProgressNext = () => {
    if (progress.value) setStep(3);
  };

  const handleSummaryLengthSelect = (length: SummaryLength) => {
    setSummaryLength(length);
    // Removed auto-generation
  };

  const handleGenerateClick = () => {
    handleGenerateRecap(summaryLength);
  };

  const handleGenerateRecap = async (length: SummaryLength, language: 'original' | 'english' = summaryLanguage) => {
    if (!selectedBook || !progress.value) return;

    setStep(4);
    setLoading(true);
    setSummary('');

    try {
      const res = await fetch('/api/recap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookTitle: selectedBook.title,
          progressType: progress.type,
          progressValue: progress.value,
          summaryLength: length,
          language: language,
          bookLanguage: selectedBook.language,
        }),
      });

      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
      }
    } catch (error) {
      console.error('Failed to generate summary', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (language: 'original' | 'english') => {
    setSummaryLanguage(language);
    handleGenerateRecap(summaryLength, language);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedBook(null);
    setSummary('');
    setProgress({ type: 'page', value: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 dark:text-slate-100">
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-center space-y-4 mb-12 relative">
          <div className="absolute right-0 top-0">
            <ThemeToggle />
          </div>
          <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Book<span className="text-blue-600">Recap</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Summarize a book up to the point you last read without spoiling the rest.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between px-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
            </div>
          ))}
          <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -z-10 hidden" /> {/* Simplified progress bar for now */}
        </div>

        {/* Step 1: Select Book */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-center mb-6">Which book are you reading?</h2>
            <BookSearch onSelectBook={handleBookSelect} />
          </div>
        )}

        {/* Step 2: Progress */}
        {step === 2 && selectedBook && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => setStep(1)} className="flex items-center text-sm text-gray-500 hover:text-blue-600 mb-6">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Search
            </button>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-slate-700 mb-8 flex items-center gap-4">
              {selectedBook.thumbnail && (
                <img src={selectedBook.thumbnail} alt={selectedBook.title} className="w-12 h-16 object-cover rounded" />
              )}
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{selectedBook.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{selectedBook.authors.join(', ')}</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-center mb-6">Where did you stop?</h2>
            <ProgressInput
              onProgressChange={handleProgressChange}
              maxPages={selectedBook.pageCount}
            />

            <div className="flex justify-center mt-8">
              <button
                onClick={handleProgressNext}
                disabled={!progress.value}
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Options */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => setStep(2)} className="flex items-center text-sm text-gray-500 hover:text-blue-600 mb-6">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Progress
            </button>

            <h2 className="text-2xl font-bold text-center mb-6">How much detail do you need?</h2>
            <SummaryOptions selected={summaryLength} onSelect={handleSummaryLengthSelect} />

            <div className="flex justify-center mt-8">
              <button
                onClick={handleGenerateClick}
                className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Sparkles className="w-4 h-4" /> Generate Recap
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
              <button onClick={() => setStep(3)} className="flex items-center text-sm text-gray-500 hover:text-blue-600">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Options
              </button>
              <button onClick={handleReset} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 dark:bg-slate-800 px-4 py-2 rounded-full transition-colors">
                <Sparkles className="w-4 h-4 mr-2" /> Start New Recap
              </button>
            </div>

            <SummaryDisplay
              summary={summary}
              isLoading={loading}
              bookLanguage={selectedBook?.language}
              onLanguageChange={handleLanguageChange}
            />
          </div>
        )}

      </div>
    </div>
  );
}
