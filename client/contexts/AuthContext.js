import { getItemAsync } from "expo-secure-store";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

const decodeToken = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

export default function AuthProvider({ children }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const checkToken = async () => {
      const token = await getItemAsync("token");
      if (token) {
        const payload = decodeToken(token);
        setCurrentUser(payload);
        setIsSignedIn(true);
      }
    };
    checkToken();
  }, []);

  return (
    <AuthContext value={{ isSignedIn, setIsSignedIn, currentUser, setCurrentUser }}>
      {children}
    </AuthContext>
  );
}