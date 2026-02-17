import { z } from "zod";

export function buildZodSchema(fields) {
  const shape = {};

  for (const f of fields) {
    if (f.required) {
      shape[f.name] = f.zod;
    } else {
      // Convert empty string to undefined so optional fields don't fail validation
      shape[f.name] = z.preprocess(
        (v) => (v === "" ? undefined : v),
        f.zod.optional()
      );
    }
  }

  return z.object(shape);
}

export function buildDefaultValues(fields, initialValues = {}) {
  const defaults = {};
  for (const f of fields) defaults[f.name] = initialValues[f.name] ?? "";
  return defaults;
}
