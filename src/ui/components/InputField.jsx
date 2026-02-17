export default function InputField({ label, name, type, placeholder, register, error, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-zinc-800">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </label>

      <input
        type={type || "text"}
        placeholder={placeholder}
        {...register(name)}
        className={`rounded-lg border px-3 py-2 text-sm outline-none transition
        ${error ? "border-red-500 focus:border-red-500" : "border-zinc-300 focus:border-black"}`}
      />

      {error ? <p className="text-xs text-red-600">{error.message}</p> : null}
    </div>
  );
}
