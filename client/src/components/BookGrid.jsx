import { useState, useEffect } from 'react';
import BookCard from './BookCard';

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (genreId) params.append('genreId', genreId);
        if (search) params.append('search', search);
        if (sortBy) params.append('sortBy', sortBy);

        const response = await fetch(${import.meta.env.VITE_API_URL}/books?);
        if (!response.ok) throw new Error('Failed to fetch books');
        const data = await response.json();
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [genreId, search, sortBy]);

  if (loading) return <div style={{ padding: '20px' }}>Loading books...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  if (books.length === 0) return <div style={{ padding: '20px' }}>No books found.</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px', padding: '20px 0' }}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
