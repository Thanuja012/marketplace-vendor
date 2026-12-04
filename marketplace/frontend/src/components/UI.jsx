export function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;
  return (
    <div className={`toast toast-${type}`}>
      <span>{message}</span>
      <button onClick={onClose}>×</button>
    </div>
  );
}

export function Spinner() {
  return <div className="spinner-container"><div className="spinner"></div></div>;
}

export function EmptyState({ message }) {
  return <div className="empty-state"><p>{message}</p></div>;
}
