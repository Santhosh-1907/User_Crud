import { apiClient } from "../client";

/**
 * ONLY THIS FILE needs changes when you get the real API.
 * Update:
 * - ENDPOINTS
 * - toApiPayload / fromApiUser mappings
 * - response shape parsing (res.data vs res.data.data etc)
 */

const ENDPOINTS = {
  list: "/users",
  create: "/users",
  update: (id) => `/users/${id}`,
  delete: (id) => `/users/${id}`,
};

// Map UI -> API payload (change if their API uses different keys)
function toApiPayload(ui) {
  return {
    firstName: ui.firstName,
    lastName: ui.lastName,
    phone: ui.phone,
    email: ui.email,
  };
}

// Map API -> UI model
function fromApiUser(u) {
  return {
    id: u.id ?? u.userId,
    firstName: u.firstName,
    lastName: u.lastName,
    phone: u.phone,
    email: u.email,
  };
}

export async function listUsers(signal) {
  const res = await apiClient.get(ENDPOINTS.list, { signal });
  const raw = res.data?.data ?? res.data;
  const arr = Array.isArray(raw) ? raw : [];
  return arr.map(fromApiUser);
}

export async function createUser(payload) {
  const res = await apiClient.post(ENDPOINTS.create, toApiPayload(payload));
  const u = res.data?.data ?? res.data;
  return fromApiUser(u);
}

export async function updateUser(id, payload) {
  const res = await apiClient.patch(ENDPOINTS.update(id), toApiPayload(payload));
  const u = res.data?.data ?? res.data;
  return fromApiUser(u);
}

export async function deleteUser(id) {
  await apiClient.delete(ENDPOINTS.delete(id));
}
