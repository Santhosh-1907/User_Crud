import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "./Button";
import InputField from "./InputField";
import { buildDefaultValues, buildZodSchema } from "../../core/validation/buildSchema";

export default function UserFormModal({
  open,
  mode, // "create" | "edit"
  fields,
  initialValues,
  onClose,
  onSubmit,
  submitting,
}) {
  const schema = useMemo(() => buildZodSchema(fields), [fields]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: buildDefaultValues(fields, initialValues),
    mode: "onBlur",
  });

  useEffect(() => {
    reset(buildDefaultValues(fields, initialValues));
  }, [fields, initialValues, reset]);

  if (!open) return null;

  const title = mode === "edit" ? "Update User" : "Create User";

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
            <p className="mt-1 text-sm text-zinc-600">
              Form fields come from config (easy to extend).
            </p>
          </div>

          <button
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg px-2 py-1 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-60"
          >
            ✕
          </button>
        </div>

        <form
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          onSubmit={handleSubmit(onSubmit)}
        >
          {fields.map((f) => (
            <div key={f.name} className="sm:col-span-1">
              <InputField
                label={f.label}
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                register={register}
                error={errors[f.name]}
                required={f.required}
              />
            </div>
          ))}

          <div className="mt-2 flex gap-2 sm:col-span-2">
            <Button type="submit" disabled={submitting || (mode === "edit" && !isDirty)}>
              {submitting ? "Saving..." : "Save"}
            </Button>
            <Button variant="ghost" type="button" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
