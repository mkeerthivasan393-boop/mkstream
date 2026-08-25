import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase, supabaseReady } from "../lib/supabaseClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(
    () => sessionStorage.getItem("mk_admin_authed") === "true"
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    if (!supabaseReady) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signIn(email, password) {
    if (!supabaseReady) {
      setUser({ email });
      return { error: null };
    }
    const { error, data } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) setUser(data.user);
    return { error };
  }

  async function signUp(email, password) {
    if (!supabaseReady) {
      setUser({ email });
      return { error: null };
    }
    const { error, data } = await supabase.auth.signUp({ email, password });
    if (!error) setUser(data.user);
    return { error };
  }

  async function signOut() {
    if (supabaseReady) await supabase.auth.signOut();
    setUser(null);
  }

  // Admin auth is a separate, dedicated flow (ID/email + password + TOTP),
  // kept distinct from viewer login per the spec.
  function adminSignIn(success) {
    if (success) {
      sessionStorage.setItem("mk_admin_authed", "true");
      setIsAdmin(true);
    }
  }
  function adminSignOut() {
    sessionStorage.removeItem("mk_admin_authed");
    setIsAdmin(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signUp,
        signOut,
        authModalOpen,
        setAuthModalOpen,
        isAdmin,
        adminSignIn,
        adminSignOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
