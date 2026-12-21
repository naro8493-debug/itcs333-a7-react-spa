
export default function ItemList({ items, onSelectItem }) {
  return (
    <div>
      <h2>Items List</h2>

      {items.map((item) => (
        <div key={item.id}>
          <button onClick={() => onSelectItem(item)}>
            {item.name}
          </button>

          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  );
}
