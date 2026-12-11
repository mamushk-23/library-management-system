import { useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Library Catalog</h1>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
        <SearchBar onSearch={setSearch} />
        
        <select value={genreId} onChange={(e) => setGenreId(e.target.value)} style={{ padding: '8px', fontSize: '16px' }}>
          <option value="">All Genres</option>
          <option value="1">Fiction</option>
          <option value="2">Sci-Fi</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '8px', fontSize: '16px' }}>
          <option value="">Sort by...</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>
      </div>
      
      <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
    </div>
  );
}

export default HomePage;
