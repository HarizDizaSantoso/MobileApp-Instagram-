import { getItem } from "expo-secure-store";
import { createContext, use, useEffect, useState } from "react";

export const AuthContext = createContext(false);

export default function AuthProvider({ children }) {
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    const token = getItem("token");

    if (token) {
      setIsSignedIn(true);
    }
  }, []);

  return (
    <AuthContext value={{ isSignedIn, setIsSignedIn }}>{children}</AuthContext>
  );
}
