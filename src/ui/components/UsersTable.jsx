import Button from "./Button";

export default function UsersTable({ fields, users, onEdit, onDelete, deletingId }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-zinc-50">
            <tr>
              {fields.map((f) => (
                <th key={f.name} className="whitespace-nowrap px-4 py-3 font-semibold text-zinc-700">
                  {f.label}
                </th>
              ))}
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-zinc-700">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-100">
            {users.length === 0 ? (
              <tr>
                <td colSpan={fields.length + 1} className="px-4 py-10 text-center text-zinc-600">
                  No users found. Create one.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-50">
                  {fields.map((f) => (
                    <td key={f.name} className="whitespace-nowrap px-4 py-3 text-zinc-800">
                      {u[f.name] ?? "-"}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => onEdit(u)}>
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => onDelete(u)}
                        disabled={deletingId === u.id}
                      >
                        {deletingId === u.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
