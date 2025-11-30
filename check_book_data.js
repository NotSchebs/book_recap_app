const apiKey = process.env.GOOGLE_BOOKS_API_KEY || '';
const query = 'The Wager';
const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=1${apiKey ? `&key=${apiKey}` : ''}`;

async function checkBookData() {
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.items && data.items.length > 0) {
            const book = data.items[0];
            console.log('Title:', book.volumeInfo.title);
            console.log('Page Count:', book.volumeInfo.pageCount);
            console.log('Has Table of Contents:', !!book.volumeInfo.tableOfContents); // Some books have this
            // Sometimes TOC is in a separate layer or not available
        } else {
            console.log('No books found');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

checkBookData();
