"use client";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const router = useRouter();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

useEffect(() => {

  const unsubscribe = onAuthStateChanged(
    auth,
    async (currentUser) => {

      if (currentUser) {

        const userDoc = await getDoc(
          doc(db, "users", currentUser.uid)
        );

        const userData = userDoc.data();

        setUser({
          ...currentUser,
          role: userData?.role || "user",
        });

      } else {

        setUser(null);

      }

      setLoading(false);
    }
  );

  return () => unsubscribe();

}, []);

  async function logout() {
    await signOut(auth);

    router.push("/login");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}