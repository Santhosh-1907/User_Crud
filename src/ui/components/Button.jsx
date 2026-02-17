export default function Button({ variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 disabled:cursor-not-allowed";

  const styles = {
    primary: "bg-black text-white hover:bg-zinc-800",
    outline: "border border-zinc-300 text-zinc-900 hover:bg-zinc-50",
    ghost: "bg-transparent text-zinc-900 hover:bg-zinc-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}
