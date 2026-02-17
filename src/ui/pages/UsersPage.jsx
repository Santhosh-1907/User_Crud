import { useEffect, useMemo, useRef, useState } from "react";
import { userFields } from "../../core/config/userFields";
import { createUser, deleteUser, listUsers, updateUser } from "../../api/usersApi";

import Button from "../components/Button";
import Spinner from "../components/Spinner";
import Toast from "../components/Toast";
import UsersTable from "../components/UsersTable";
import UserFormModal from "../components/UserFormModal";

export default function UsersPage() {
  const fields = useMemo(() => userFields, []);
  const abortRef = useRef(null);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [toast, setToast] = useState({ type: "info", message: "" });

  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState("create");
  const [activeUser, setActiveUser] = useState(null);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const showToast = (type, message) => setToast({ type, message });

  const load = async () => {
    setLoading(true);
    try {
      abortRef.current?.abort?.();
      abortRef.current = new AbortController();
      const data = await listUsers(abortRef.current.signal);
      setUsers(Array.isArray(data) ? data : []);
    } catch (e) {
      showToast("error", e?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    return () => abortRef.current?.abort?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreate = () => {
    setMode("create");
    setActiveUser(null);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setMode("edit");
    setActiveUser(user);
    setModalOpen(true);
  };

  const closeModal = () => {
    if (!saving) setModalOpen(false);
  };

  const handleSave = async (formValues) => {
    setSaving(true);
    try {
      if (mode === "create") {
        const created = await createUser(formValues);
        setUsers((prev) => [created, ...prev]);
        showToast("success", "User created");
      } else {
        const updated = await updateUser(activeUser.id, formValues);
        setUsers((prev) => prev.map((u) => (u.id === activeUser.id ? updated : u)));
        showToast("success", "User updated");
      }
      setModalOpen(false);
    } catch (e) {
      const msg = e?.response?.data?.message || e?.message || "Save failed";
      showToast("error", msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (user) => {
    const ok = confirm(`Delete ${user.firstName} ${user.lastName}?`);
    if (!ok) return;

    setDeletingId(user.id);
    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      showToast("success", "User deleted");
    } catch (e) {
      showToast("error", e?.message || "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <Toast
        type={toast.type}
        message={toast.message}
        onClose={() => setToast({ type: "info", message: "" })}
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">User CRUD</h1>
            <p className="mt-1 text-sm text-zinc-600">
              
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={load} disabled={loading}>
              Refresh
            </Button>
            <Button onClick={openCreate}>+ New User</Button>
          </div>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <Spinner label="Loading users..." />
            </div>
          ) : (
            <UsersTable
              fields={fields}
              users={users}
              onEdit={openEdit}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </div>
      </div>

      <UserFormModal
        open={modalOpen}
        mode={mode}
        fields={fields}
        initialValues={activeUser || {}}
        onClose={closeModal}
        onSubmit={handleSave}
        submitting={saving}
      />
    </div>
  );
}
