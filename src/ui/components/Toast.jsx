export default function Toast({ type = "info", message, onClose }) {
  if (!message) return null;

  const styles = {
    info: "border-zinc-200 bg-white text-zinc-900",
    success: "border-green-200 bg-green-50 text-green-900",
    error: "border-red-200 bg-red-50 text-red-900",
  };

  return (
    <div className="fixed right-4 top-4 z-50 max-w-md">
      <div className={`rounded-xl border px-4 py-3 shadow-sm ${styles[type]}`}>
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm">{message}</p>
          <button onClick={onClose} className="text-sm font-semibold opacity-70 hover:opacity-100">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
