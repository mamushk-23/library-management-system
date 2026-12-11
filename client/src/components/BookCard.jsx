import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ margin: '0 0 8px 0' }}>{book.title}</h3>
      <p style={{ margin: '0 0 8px 0', color: '#555' }}>by {book.author}</p>
      <p style={{ margin: '0 0 8px 0', fontSize: '0.9em' }}>Genre: {book.genre?.name || 'N/A'}</p>
      <p style={{ margin: '0 0 16px 0', fontSize: '0.9em' }}>Copies: {book.totalCopies}</p>
      <Link to={/books/} style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>View Details</Link>
    </div>
  );
}

export default BookCard;
