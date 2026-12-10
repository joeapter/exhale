"use client";

import { useState } from "react";

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: string;
}

const ROLES = ["SUPER_ADMIN", "ADMIN", "EDITOR"] as const;

const inputStyle = {
  fontFamily: "Jost",
  fontWeight: 300,
  fontSize: "0.9375rem",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid rgba(184,144,128,0.45)",
  color: "var(--color-espresso)",
  padding: "0.5rem 0",
  width: "100%",
  outline: "none",
};

const labelStyle = {
  fontFamily: "Jost",
  fontWeight: 400,
  fontSize: "0.7rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
  color: "var(--color-taupe-light)",
  display: "block",
  marginBottom: "0.25rem",
};

const roleBadgeColor: Record<string, string> = {
  SUPER_ADMIN: "rgba(90,122,90,0.15)",
  ADMIN: "rgba(184,144,128,0.2)",
  EDITOR: "rgba(155,143,132,0.15)",
};

export default function UsersClient({ initialUsers, currentUserId }: { initialUsers: AdminUser[]; currentUserId: string }) {
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ email: "", name: "", password: "", role: "EDITOR" as string });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: "", role: "", password: "" });

  const createUser = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setUsers((prev) => [...prev, data.user]);
      setForm({ email: "", name: "", password: "", role: "EDITOR" });
      setShowForm(false);
      setSuccess("User created.");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create user.");
    } finally {
      setSubmitting(false);
    }
  };

  const openEdit = (user: AdminUser) => {
    setEditingId(user.id);
    setEditForm({ name: user.name ?? "", role: user.role, password: "" });
    setError("");
  };

  const saveEdit = async (id: string) => {
    setSubmitting(true);
    setError("");
    try {
      const payload: Record<string, string> = {};
      if (editForm.name) payload.name = editForm.name;
      if (editForm.role) payload.role = editForm.role;
      if (editForm.password) payload.password = editForm.password;

      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setUsers((prev) => prev.map((u) => (u.id === id ? data.user : u)));
      setEditingId(null);
      setSuccess("User updated.");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update user.");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Delete this user? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete user.");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          {success && <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#5a7a5a" }}>{success}</p>}
          {error && <p style={{ fontFamily: "Jost", fontSize: "0.8rem", color: "#c0392b" }}>{error}</p>}
        </div>
        <button
          onClick={() => { setShowForm((v) => !v); setError(""); }}
          style={{ fontFamily: "Jost", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, background: "var(--color-espresso)", color: "white", border: "none", padding: "0.65rem 1.5rem", cursor: "pointer" }}
        >
          {showForm ? "Cancel" : "+ Add User"}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div style={{ background: "#FAF7F2", border: "1px solid rgba(228,216,201,0.8)", padding: "1.5rem", marginBottom: "2rem" }}>
          <h3 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 300, fontSize: "1.2rem", color: "var(--color-espresso)", marginBottom: "1.5rem" }}>New Admin User</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem 2rem" }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Sara Cohen" />
            </div>
            <div>
              <label style={labelStyle}>Email</label>
              <input style={inputStyle} type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="sara@example.com" />
            </div>
            <div>
              <label style={labelStyle}>Password (min 8 chars)</label>
              <input style={inputStyle} type="password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
            </div>
            <div>
              <label style={labelStyle}>Role</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
                {ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={createUser}
            disabled={submitting}
            style={{ marginTop: "1.5rem", fontFamily: "Jost", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, background: "var(--color-espresso)", color: "white", border: "none", padding: "0.65rem 1.75rem", cursor: submitting ? "not-allowed" : "pointer", opacity: submitting ? 0.6 : 1 }}
          >
            {submitting ? "Creating..." : "Create User"}
          </button>
        </div>
      )}

      {/* Users table */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "rgba(184,144,128,0.12)" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto auto auto", gap: "1rem", padding: "0.6rem 1rem", background: "#FAF7F2" }}>
          {["Name", "Email", "Role", "Created", ""].map((h) => (
            <span key={h} style={{ fontFamily: "Jost", fontSize: "0.68rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "var(--color-taupe-light)" }}>{h}</span>
          ))}
        </div>

        {users.map((user) => (
          <div key={user.id} style={{ background: "white" }}>
            {editingId === user.id ? (
              <div style={{ padding: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto auto", gap: "1rem", alignItems: "end" }}>
                <div>
                  <label style={labelStyle}>Name</label>
                  <input style={inputStyle} value={editForm.name} onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label style={labelStyle}>New Password</label>
                  <input style={inputStyle} type="password" placeholder="Leave blank to keep" value={editForm.password} onChange={(e) => setEditForm((f) => ({ ...f, password: e.target.value }))} />
                </div>
                <div>
                  <label style={labelStyle}>Role</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={editForm.role} onChange={(e) => setEditForm((f) => ({ ...f, role: e.target.value }))}>
                    {ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}
                  </select>
                </div>
                <button onClick={() => saveEdit(user.id)} disabled={submitting} style={{ fontFamily: "Jost", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, background: "var(--color-espresso)", color: "white", border: "none", padding: "0.5rem 1rem", cursor: "pointer" }}>Save</button>
                <button onClick={() => setEditingId(null)} style={{ fontFamily: "Jost", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, background: "none", border: "1px solid rgba(184,144,128,0.4)", color: "var(--color-taupe-light)", padding: "0.5rem 1rem", cursor: "pointer" }}>Cancel</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto auto auto", gap: "1rem", padding: "0.875rem 1rem", alignItems: "center" }}>
                <span style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-espresso)" }}>{user.name ?? "—"}</span>
                <span style={{ fontFamily: "Jost", fontSize: "0.875rem", color: "var(--color-taupe-light)" }}>{user.email}</span>
                <span style={{ fontFamily: "Jost", fontSize: "0.72rem", letterSpacing: "0.08em", background: roleBadgeColor[user.role] ?? "transparent", padding: "0.2rem 0.6rem", color: "var(--color-espresso)", whiteSpace: "nowrap" as const }}>{user.role.replace("_", " ")}</span>
                <span style={{ fontFamily: "Jost", fontSize: "0.75rem", color: "var(--color-taupe-light)", whiteSpace: "nowrap" as const }}>{new Date(user.createdAt).toLocaleDateString()}</span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={() => openEdit(user)} style={{ fontFamily: "Jost", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, background: "none", border: "1px solid rgba(184,144,128,0.3)", color: "var(--color-taupe-light)", padding: "0.3rem 0.75rem", cursor: "pointer" }}>Edit</button>
                  {user.id !== currentUserId && (
                    <button onClick={() => deleteUser(user.id)} style={{ fontFamily: "Jost", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, background: "none", border: "1px solid rgba(180,100,100,0.3)", color: "rgba(180,100,100,0.8)", padding: "0.3rem 0.75rem", cursor: "pointer" }}>Delete</button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
