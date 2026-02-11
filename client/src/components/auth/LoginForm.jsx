import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../features/auth/authSlice";

export default function LoginForm() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: "admin@jiraclone.dev", password: "Password123!" });

  const submit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <form onSubmit={submit} className="bg-slate-900 p-6 rounded-lg w-full max-w-sm space-y-4">
      <h2 className="text-xl font-semibold">Login</h2>
      <input className="w-full bg-slate-800 p-2 rounded" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="w-full bg-slate-800 p-2 rounded" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <button className="w-full bg-brand-500 rounded p-2" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
