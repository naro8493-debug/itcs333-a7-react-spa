
import { useState, useEffect } from 'react';

import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadItems() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');

      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }

      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError('Error: Failed to load items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

 
async function handleAddItem(name) {
  setError('');

  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name })
    });

    if (!response.ok) {
      throw new Error('Failed to add item');
    }

    const newItem = await response.json();

    setItems((currentItems) => [...currentItems, newItem]);

  } catch (err) {
    setError('Error: Failed to add item.');
  }
}


  return (
    <div>
      <h1>Items</h1>

      {error && <p role="alert">{error}</p>}

      {loading ? (
        <p role="status">Loading items...</p>
      ) : (
        <>
          {selectedItem ? (
            <ItemDetail
              item={selectedItem}
              onBack={() => setSelectedItem(null)}
            />
          ) : (
            <ItemList
              items={items}
              onSelectItem={setSelectedItem}
            />
          )}

          <AddItemForm onAddItem={handleAddItem} />
        </>
      )}
    </div>
  );
}



