import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { sweetsAPI, Sweet, CreateSweetData } from '../api/api';
import './AdminPanel.css';

const AdminPanel: React.FC = () => {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [formData, setFormData] = useState<CreateSweetData>({
    name: '',
    category: '',
    price: 0,
    quantity: 0,
  });
  const [restockData, setRestockData] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    if (!isAdmin) {
      navigate('/dashboard');
      return;
    }
    loadSweets();
  }, [isAdmin, navigate]);

  const loadSweets = async () => {
    try {
      setLoading(true);
      const data = await sweetsAPI.getAll();
      setSweets(data);
    } catch (err) {
      alert('Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSweet) {
        await sweetsAPI.update(editingSweet.id, formData);
      } else {
        await sweetsAPI.create(formData);
      }
      resetForm();
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this sweet?')) return;
    try {
      await sweetsAPI.delete(id);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  const handleRestock = async (id: number) => {
    const quantity = restockData[id];
    if (!quantity || quantity <= 0) {
      alert('Please enter a valid quantity');
      return;
    }
    try {
      await sweetsAPI.restock(id, quantity);
      setRestockData({ ...restockData, [id]: 0 });
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Restock failed');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', category: '', price: 0, quantity: 0 });
    setEditingSweet(null);
    setShowForm(false);
  };

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Admin Panel</h1>
        <div>
          <button onClick={() => navigate('/dashboard')} className="btn-secondary">
            Back to Dashboard
          </button>
          <button onClick={logout} className="btn-secondary">Logout</button>
        </div>
      </header>

      <div className="admin-content">
        <div className="admin-actions">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'Cancel' : 'Add New Sweet'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="sweet-form">
            <h2>{editingSweet ? 'Edit Sweet' : 'Add New Sweet'}</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  min="0"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              {editingSweet ? 'Update' : 'Create'}
            </button>
            {editingSweet && (
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            )}
          </form>
        )}

        <div className="sweets-table">
          <h2>All Sweets</h2>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sweets.map((sweet) => (
                  <tr key={sweet.id}>
                    <td>{sweet.id}</td>
                    <td>{sweet.name}</td>
                    <td>{sweet.category}</td>
                    <td>${Number(sweet.price).toFixed(2)}</td>
                    <td>{sweet.quantity}</td>
                    <td>
                      <div className="action-buttons">
                        <button onClick={() => handleEdit(sweet)} className="btn-edit">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(sweet.id)} className="btn-delete">
                          Delete
                        </button>
                        <div className="restock-group">
                          <input
                            type="number"
                            min="1"
                            placeholder="Qty"
                            value={restockData[sweet.id] || ''}
                            onChange={(e) =>
                              setRestockData({
                                ...restockData,
                                [sweet.id]: parseInt(e.target.value) || 0,
                              })
                            }
                            className="restock-input"
                          />
                          <button
                            onClick={() => handleRestock(sweet.id)}
                            className="btn-restock"
                          >
                            Restock
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

