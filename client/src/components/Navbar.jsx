import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { state } = useReadingList();
  const token = localStorage.getItem('token');

  return (
    <nav style={{ padding: '15px', background: '#f8f9fa', display: 'flex', gap: '15px', alignItems: 'center', borderBottom: '1px solid #ddd' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
      <Link to="/space-booking" style={{ textDecoration: 'none', color: '#333' }}>Book Space</Link>
      <span style={{ fontWeight: 'bold', marginLeft: 'auto' }}>Reading List: {state.length}</span>
      {token ? (
        <button onClick={() => { localStorage.removeItem('token'); window.location.href='/login'; }} style={{ padding: '5px 10px' }}>Logout</button>
      ) : (
        <Link to="/login" style={{ textDecoration: 'none', color: '#007bff' }}>Login</Link>
      )}
    </nav>
  );
}

export default Navbar;
