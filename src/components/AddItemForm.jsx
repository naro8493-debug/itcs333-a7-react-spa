
import { useState } from 'react';

export default function AddItemForm({ onAddItem }) {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    onAddItem(name.trim());
    setName('');
  }

  return (
    <div>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="item-name">Name:</label>

        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter item name"
        />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}
