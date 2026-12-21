
export default function ItemDetail({ item, onBack }) {
  if (!item) {
    return null;
  }

  return (
    <div>
      <h2>Item Details</h2>

      <p>Name: {item.name}</p>

      <p>Item ID: {item.id}</p>

      <p>Price: ${item.price}</p>

      <button onClick={onBack}>
        Back to Items
      </button>
    </div>
  );
}
