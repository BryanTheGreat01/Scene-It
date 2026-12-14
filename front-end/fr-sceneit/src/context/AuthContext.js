"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

// create the context that will hold the login information
const AuthContext = createContext(null);

// wraps the whole app and fills the context with the current login information
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // the logged-in Firebase user, or null
  const [loading, setLoading] = useState(true); // true until Firebase has checked

  useEffect(() => {
    // called whenever someone logs in or out
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe; // stop listening if this component is removed
  }, []);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// allows any page to read the context
export function useAuth() {
  return useContext(AuthContext);
}