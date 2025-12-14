import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { sweetsAPI, Sweet } from '../api/api';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      setLoading(true);
      const data = await sweetsAPI.getAll();
      setSweets(data);
    } catch (err: any) {
      setError('Failed to load sweets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchName) params.name = searchName;
      if (searchCategory) params.category = searchCategory;
      if (minPrice) params.minPrice = parseFloat(minPrice);
      if (maxPrice) params.maxPrice = parseFloat(maxPrice);

      const data = await sweetsAPI.search(params);
      setSweets(data);
    } catch (err: any) {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (id: number) => {
    try {
      await sweetsAPI.purchase(id, 1);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Purchase failed. Please try again.');
    }
  };

  const handleClearSearch = () => {
    setSearchName('');
    setSearchCategory('');
    setMinPrice('');
    setMaxPrice('');
    loadSweets();
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🍬 Sweet Shop Management System</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}!</span>
          {isAdmin && <span className="admin-badge">Admin</span>}
          <button onClick={logout} className="btn-secondary">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="search-section">
          <h2>Search & Filter</h2>
          <div className="search-form">
            <input
              type="text"
              placeholder="Search by name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Search by category"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
            />
            <input
              type="number"
              placeholder="Min price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              step="0.01"
            />
            <input
              type="number"
              placeholder="Max price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              step="0.01"
            />
            <button onClick={handleSearch} className="btn-primary">Search</button>
            <button onClick={handleClearSearch} className="btn-secondary">Clear</button>
          </div>
        </div>

        {isAdmin && (
          <div className="admin-section">
            <Link to="/admin" className="btn-primary">Admin Panel</Link>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <div className="sweets-grid">
          {loading ? (
            <div className="loading">Loading sweets...</div>
          ) : sweets.length === 0 ? (
            <div className="no-sweets">No sweets found.</div>
          ) : (
            sweets.map((sweet) => (
              <div key={sweet.id} className="sweet-card">
                <h3>{sweet.name}</h3>
                <p className="category">{sweet.category}</p>
                <p className="price">${Number(sweet.price).toFixed(2)}</p>
                <p className={`quantity ${sweet.quantity === 0 ? 'out-of-stock' : ''}`}>
                  {sweet.quantity === 0 ? 'Out of Stock' : `In Stock: ${sweet.quantity}`}
                </p>
                <button
                  onClick={() => handlePurchase(sweet.id)}
                  disabled={sweet.quantity === 0}
                  className="btn-purchase"
                >
                  Purchase
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

