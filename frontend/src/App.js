import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Fetch all items
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/items');
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
      alert('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  // Add new item
  const handleAddItem = async (formData) => {
    try {
      const response = await axios.post('/api/items', formData);
      setItems([response.data, ...items]);
      alert('Item added successfully!');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item');
    }
  };

  // Update item
  const handleUpdateItem = async (id, formData) => {
    try {
      const response = await axios.put(`/api/items/${id}`, formData);
      setItems(items.map(item => item.id === id ? response.data : item));
      setEditingItem(null);
      alert('Item updated successfully!');
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item');
    }
  };

  // Delete item
  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`/api/items/${id}`);
        setItems(items.filter(item => item.id !== id));
        alert('Item deleted successfully!');
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item');
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📝 Simple CRUD App</h1>
        <p>Manage your items easily</p>
      </header>

      <main className="main-content">
        <div className="form-section">
          <h2>{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
          <ItemForm 
            onSubmit={editingItem ? (data) => handleUpdateItem(editingItem.id, data) : handleAddItem}
            initialData={editingItem}
            onCancel={editingItem ? handleCancelEdit : null}
            isEditing={!!editingItem}
          />
        </div>

        <div className="list-section">
          <h2>Items ({items.length})</h2>
          {loading ? (
            <p className="loading">Loading...</p>
          ) : items.length === 0 ? (
            <p className="empty-state">No items yet. Create one to get started!</p>
          ) : (
            <ItemList 
              items={items}
              onDelete={handleDeleteItem}
              onEdit={handleEdit}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
