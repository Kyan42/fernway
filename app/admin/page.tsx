"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/login")
      .then((res) => setAuthed(res.ok))
      .catch(() => setAuthed(false));
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
    } else {
      const data = await res.json();
      setError(data.error ?? "Login failed");
    }
  }

  if (authed === null) {
    return <p className="page-subtitle">Checking session…</p>;
  }

  if (!authed) {
    return (
      <div className="admin-panel">
        <h1 className="page-title">Admin</h1>
        <p className="page-subtitle">Sign in to manage the shop.</p>
        <form className="form-grid" onSubmit={login} data-testid="admin-login">
          <label>
            Admin password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="admin-password"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="checkout-btn">Sign in</button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h1 className="page-title">Admin</h1>
      <p className="page-subtitle">You are signed in.</p>
      <p>Shop management tools will land here.</p>
    </div>
  );
}
