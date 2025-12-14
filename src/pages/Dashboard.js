import React, { useEffect, useState } from 'react';
import { sweetsAPI } from '../api';
import { useAuth } from '../AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [error, setError] = useState('');
  const [newSweet, setNewSweet] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
  });

  const isAdmin = user && user.role === 'admin';

  async function loadSweets() {
    try {
      const res = await sweetsAPI.getAll();
      setSweets(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load sweets');
    }
  }

  useEffect(() => {
    loadSweets();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    try {
      const res = await sweetsAPI.search({
        name: search || undefined,
        category: category || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
      });
      setSweets(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Search failed');
    }
  }

  async function handlePurchase(id) {
    try {
      await sweetsAPI.purchase(id);
      loadSweets();
    } catch (err) {
      setError(err.response?.data?.error || 'Purchase failed');
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await sweetsAPI.create({
        name: newSweet.name,
        category: newSweet.category,
        price: Number(newSweet.price),
        quantity: Number(newSweet.quantity),
      });
      setNewSweet({ name: '', category: '', price: '', quantity: '' });
      loadSweets();
    } catch (err) {
      setError(err.response?.data?.error || 'Create failed');
    }
  }

  async function handleDelete(id) {
    try {
      await sweetsAPI.delete(id);
      loadSweets();
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed');
    }
  }

  return (
    <div>
      <h2>Available Sweets</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}

      <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: 5 }}
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ marginRight: 5 }}
        />
        <input
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={{ marginRight: 5 }}
        />
        <input
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{ marginRight: 5 }}
        />
        <button type="submit">Search</button>
      </form>

      {isAdmin && (
        <div style={{ marginBottom: 20 }}>
          <h3>Add New Sweet</h3>
          <form onSubmit={handleCreate}>
            <input
              placeholder="Name"
              value={newSweet.name}
              onChange={(e) => setNewSweet({ ...newSweet, name: e.target.value })}
            />
            <input
              placeholder="Category"
              value={newSweet.category}
              onChange={(e) => setNewSweet({ ...newSweet, category: e.target.value })}
            />
            <input
              placeholder="Price"
              value={newSweet.price}
              onChange={(e) => setNewSweet({ ...newSweet, price: e.target.value })}
            />
            <input
              placeholder="Quantity"
              value={newSweet.quantity}
              onChange={(e) => setNewSweet({ ...newSweet, quantity: e.target.value })}
            />
            <button type="submit">Add</button>
          </form>
        </div>
      )}

      <table border={1} cellPadding={5} cellSpacing={0}>
        <thead>
          <tr>
            <th>Name</th><th>Category</th><th>Price</th><th>Quantity</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sweets.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.category}</td>
              <td>{s.price}</td>
              <td>{s.quantity}</td>
              <td>
                <button onClick={() => handlePurchase(s._id)} disabled={s.quantity === 0}>
                  Purchase
                </button>
                {isAdmin && (
                  <button style={{ marginLeft: 5 }} onClick={() => handleDelete(s._id)}>
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
          {sweets.length === 0 && (
            <tr>
              <td colSpan={5}>No sweets found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
