import React from 'react';

function ItemList({ items, onDelete, onEdit }) {
  return (
    <div className="items-list">
      {items.map((item) => (
        <div key={item.id} className="item-card">
          <div className="item-content">
            <h3 className="item-title">{item.title}</h3>
            {item.description && <p className="item-description">{item.description}</p>}
            <span className="item-date">
              {new Date(item.created_at).toLocaleDateString()}
            </span>
          </div>
          <div className="item-actions">
            <button 
              onClick={() => onEdit(item)} 
              className="btn btn-edit"
              title="Edit"
            >
              ✏️ Edit
            </button>
            <button 
              onClick={() => onDelete(item.id)} 
              className="btn btn-delete"
              title="Delete"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ItemList;
