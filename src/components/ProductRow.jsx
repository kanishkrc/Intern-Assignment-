import { useState } from 'react';

const ProductRow = ({ product }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(product.title);

  const handleSave = () => {

    setIsEditing(false);
  };

  return (
    <tr style={{ borderBottom: '1px solid #ddd' }}>
      <td style={{ padding: '10px' }}>
        {isEditing ? (
          <div style={{ display: 'flex', gap: '5px' }}>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
            />
            <button onClick={handleSave}>Save</button>
          </div>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{title}</span>
            <button 
              onClick={() => setIsEditing(true)} 
              style={{ marginLeft: '10px', fontSize: '0.8rem' }}
            >
              ✏️
            </button>
          </div>
        )}
      </td>
      <td style={{ padding: '10px' }}>{product.brand}</td>
      <td style={{ padding: '10px' }}>{product.category}</td>
      <td style={{ padding: '10px' }}>${product.price}</td>
      <td style={{ padding: '10px' }}>{product.rating}</td>
    </tr>
  );
};

export default ProductRow;