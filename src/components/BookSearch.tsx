'use client';

import { useState, useEffect } from 'react';
import { Search, Book, Loader2 } from 'lucide-react';

interface BookData {
  id: string;
  title: string;
  authors: string[];
  thumbnail?: string;
  pageCount?: number;
  language?: string;
}

interface BookSearchProps {
  onSelectBook: (book: BookData) => void;
}

export default function BookSearch({ onSelectBook }: BookSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<BookData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        performSearch(query);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (!res.ok) throw new Error('Failed to fetch books');
      const data = await res.json();
      setResults(data.books || []);
    } catch (err) {
      setError('Failed to search books. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) performSearch(query);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a book..."
          className="w-full p-4 pl-12 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        {loading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
          </div>
        )}
      </form>

      {error && (
        <p className="text-sm text-red-500 text-center">{error}</p>
      )}

      {results.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-100 shadow-lg overflow-hidden max-h-96 overflow-y-auto">
          {results.map((book) => (
            <button
              key={book.id}
              onClick={() => onSelectBook(book)}
              className="w-full p-4 text-left hover:bg-gray-50 flex items-start gap-4 border-b border-gray-50 last:border-0 transition-colors"
            >
              <div className="w-12 h-16 bg-gray-200 rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                {book.thumbnail ? (
                  <img src={book.thumbnail} alt={book.title} className="w-full h-full object-cover" />
                ) : (
                  <Book className="w-6 h-6 text-gray-400" />
                )}
              </div>
              <div>
                <h3 className="font-medium text-gray-900 line-clamp-2">{book.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-1">{book.authors.join(', ')}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
