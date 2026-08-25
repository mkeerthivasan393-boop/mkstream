import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

// Popup login/signup modal (not a full page) — the notes specify this
// opens as a pop-up model with email/password login or sign-up.
export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!authModalOpen) return null;

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = mode === "login" ? await signIn(email, password) : await signUp(email, password);
    setLoading(false);
    if (error) setError(error.message);
    else setAuthModalOpen(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70" onClick={() => setAuthModalOpen(false)} />
      <div className="relative panel w-full max-w-sm p-6">
        <button
          aria-label="Close"
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-3 right-3 text-white/60 hover:text-mk-gold"
        >
          ✕
        </button>
        <h2 className="font-display text-mk-gold text-xl text-center mb-1">MK Stream</h2>
        <p className="text-center text-white/60 text-sm mb-5">
          {mode === "login" ? "Log in to your account" : "Create a new account"}
        </p>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/60 border border-mk-line rounded-lg px-3 py-2 outline-none focus:border-mk-gold"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/60 border border-mk-line rounded-lg px-3 py-2 outline-none focus:border-mk-gold"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button disabled={loading} type="submit" className="gold-btn w-full py-2">
            {loading ? "Please wait…" : mode === "login" ? "Log In" : "Sign Up"}
          </button>
        </form>
        <button
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
          className="w-full text-center text-sm text-white/60 hover:text-mk-gold mt-4"
        >
          {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Log in"}
        </button>
      </div>
    </div>
  );
}
