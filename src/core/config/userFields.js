import { z } from "zod";

export const userFields = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    placeholder: "Enter first name",
    required: true,
    zod: z.string().trim().min(1, "First name is required").max(50, "Max 50 chars"),
    registerOptions: {
      setValueAs: (v) => (typeof v === "string" ? v.trimStart() : v),
    },
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    placeholder: "Enter last name",
    required: true,
    zod: z.string().trim().min(1, "Last name is required").max(50, "Max 50 chars"),
    registerOptions: {
      setValueAs: (v) => (typeof v === "string" ? v.trimStart() : v),
    },
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter 10-digit phone number",
    required: true,

    // ✅ exact 10 digits
    zod: z
      .string()
      .trim()
      .regex(/^\d{10}$/, "Phone must be exactly 10 digits"),

    // ✅ mobile keypad + enforce length at input
    inputProps: {
      inputMode: "numeric",
      pattern: "[0-9]*",
      maxLength: 10,
      autoComplete: "tel",
    },

    // ✅ strips non-digits + limits to 10 while typing/pasting
    registerOptions: {
      setValueAs: (v) =>
        typeof v === "string" ? v.replace(/\D/g, "").slice(0, 10) : v,
    },
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter email",
    required: true,

    // ✅ valid email only
    zod: z.string().trim().email("Enter a valid email"),

    inputProps: {
      inputMode: "email",
      autoComplete: "email",
      spellCheck: false,
    },

    // ✅ trim + lowercase
    registerOptions: {
      setValueAs: (v) =>
        typeof v === "string" ? v.trim().toLowerCase() : v,
    },
  },
];
