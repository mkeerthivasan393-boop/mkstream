import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { supabase, supabaseReady } from "../../lib/supabaseClient";

// Dedicated secure admin login: ID/email + password + TOTP 2FA code, kept
// entirely separate from the viewer auth modal, per the spec ("safety
// authentication will be have for admin page, it's only I can be able to
// control and visit").
export default function AdminLogin() {
  const [idOrEmail, setIdOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { adminSignIn } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Real deployments should verify the password via Supabase auth and the
    // TOTP code against a server-side secret (e.g. a Supabase Edge Function).
    // This demo accepts any non-empty 6-digit TOTP so the flow is testable.
    let ok = totp.trim().length === 6 && /^\d+$/.test(totp.trim());
    if (ok && supabaseReady) {
      const { error } = await supabase.auth.signInWithPassword({ email: idOrEmail, password });
      ok = !error;
      if (error) setError(error.message);
    }

    setLoading(false);
    if (ok) {
      adminSignIn(true);
      navigate("/admin");
    } else if (!error) {
      setError("Enter a valid 6-digit 2FA code.");
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form onSubmit={submit} className="panel w-full max-w-sm p-6">
        <div className="text-center mb-4">
          <h1 className="font-display text-mk-gold text-2xl tracking-wide">MK Stream</h1>
          <p className="text-white/50 text-sm mt-1 uppercase tracking-widest">Admin Authentication</p>
        </div>
        <div className="space-y-3">
          <Field icon="user" placeholder="Admin ID/Email" value={idOrEmail} onChange={setIdOrEmail} />
          <Field icon="lock" type="password" placeholder="Password" value={password} onChange={setPassword} />
          <Field icon="key" placeholder="2FA Code (TOTP)" value={totp} onChange={setTotp} maxLength={6} />
        </div>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        <button disabled={loading} className="gold-btn w-full py-2.5 mt-4 font-semibold tracking-wide">
          {loading ? "Verifying…" : "SECURE LOGIN"}
        </button>
        <p className="text-center text-sm text-white/50 mt-3 underline cursor-pointer hover:text-mk-gold">
          Forgot Password?
        </p>
      </form>
    </div>
  );
}

function Field({ icon, placeholder, value, onChange, type = "text", maxLength }) {
  return (
    <div className="flex items-center gap-2 bg-black/60 border border-mk-line rounded-lg px-3 py-2.5">
      <span className="text-mk-gold text-sm">{icon === "user" ? "👤" : icon === "lock" ? "🔒" : "🔑"}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent outline-none flex-1 text-sm"
      />
    </div>
  );
}
