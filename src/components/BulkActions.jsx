function BulkActions({ toggleAll }) {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <button className="green-btn" onClick={() => toggleAll(true)}>
        ENABLE ALL
      </button>

      <button className="red-btn" onClick={() => toggleAll(false)}>
        DISABLE ALL
      </button>
    </div>
  );
}

export default BulkActions;