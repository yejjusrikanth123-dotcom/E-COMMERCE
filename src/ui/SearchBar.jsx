import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = ({ value, onChange }) => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && value.trim()) {
      navigate('/products');
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search products..."
      value={value}
      onChange={handleChange}
      onKeyPress={handleSearch}
    />
  );
};

export default SearchBar;
