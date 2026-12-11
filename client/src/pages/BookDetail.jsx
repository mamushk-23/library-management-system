import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const response = await fetch(${import.meta.env.VITE_API_URL}/books/);
        if (!response.ok) throw new Error('Failed to fetch book');
        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div style={{ padding: '20px' }}>Loading book details...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  if (!book) return <div style={{ padding: '20px' }}>Book not found.</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>{book.title}</h1>
      <h3 style={{ color: '#555' }}>by {book.author}</h3>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p><strong>Genre:</strong> {book.genre?.name}</p>
      <p><strong>Total Copies:</strong> {book.totalCopies}</p>
      <p><strong>Description:</strong> {book.description || 'No description available.'}</p>
    </div>
  );
}

export default BookDetail;
