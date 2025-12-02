import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
        return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    try {
        const GOOGLE_BOOKS_API_URL = 'https://www.googleapis.com/books/v1/volumes';
        const apiKey = process.env.GOOGLE_BOOKS_API_KEY; // Optional: Use API key if available

        const url = `${GOOGLE_BOOKS_API_URL}?q=${encodeURIComponent(query)}&maxResults=40&printType=books${apiKey ? `&key=${apiKey}` : ''}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Google Books API error: ${response.statusText}`);
        }

        const data = await response.json();

        const books = data.items?.map((item: any) => ({
            id: item.id,
            title: item.volumeInfo.title,
            authors: item.volumeInfo.authors || ['Unknown Author'],
            thumbnail: item.volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:'), // Ensure HTTPS
            pageCount: item.volumeInfo.pageCount,
            language: item.volumeInfo.language,
        })) || [];

        return NextResponse.json({ books });
    } catch (error) {
        console.error('Search API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch books' },
            { status: 500 }
        );
    }
}
