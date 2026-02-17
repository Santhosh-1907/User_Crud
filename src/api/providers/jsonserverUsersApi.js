import { apiClient } from "../client";

export async function listUsers(signal) {
  const res = await apiClient.get("/users", { signal });
  return res.data;
}

export async function createUser(payload) {
  const res = await apiClient.post("/users", payload);
  return res.data;
}

export async function updateUser(id, payload) {
  const res = await apiClient.patch(`/users/${id}`, payload);
  return res.data;
}

export async function deleteUser(id) {
  await apiClient.delete(`/users/${id}`);
}
