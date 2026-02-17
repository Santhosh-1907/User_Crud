export default function Spinner({ label = "Loading..." }) {
  return (
    <div className="flex items-center gap-3 text-sm text-zinc-700">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-black" />
      <span>{label}</span>
    </div>
  );
}
