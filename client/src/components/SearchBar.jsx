import { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(inputValue);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [inputValue, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      style={{ padding: '8px', width: '100%', maxWidth: '400px', fontSize: '16px' }}
    />
  );
}

export default SearchBar;
