
import { useEffect, useState } from "react";
import ItemList from "./components/ItemList";
import ItemDetail from "./components/ItemDetail";
import AddItemForm from "./components/AddItemForm";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/items");

      if (!response.ok) {
        throw new Error("Failed to load items.");
      }

      const data = await response.json();

      setItems(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAddItem(name) {
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    if (!response.ok) {
      throw new Error("Failed to add item.");
    }

    await response.json();
    setSelectedItem(null);
    await fetchItems();
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onAddItem={handleAddItem} />

      {loading && (
        <p role="status">Loading items...</p>
      )}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button onClick={fetchItems}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        selectedItem ? (
          <ItemDetail
            item={selectedItem}
            onBack={() => setSelectedItem(null)}
          />
        ) : (
          <ItemList
            items={items}
            onSelectItem={setSelectedItem}
          />
        )
      )}
    </div>
  );
}


