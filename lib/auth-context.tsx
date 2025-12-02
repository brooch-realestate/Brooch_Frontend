"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface User {
  id: string;
  email: string;
  name?: string;
  userType?: string;
  needsUserType?: boolean;
  isNewUser?: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  token: null,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user) {
      // Extract user data from NextAuth session
      const userData: User = {
        id: session.user.id || "",
        email: session.user.email || "",
        name: session.user.name || undefined,
        userType: session.user.userType,
        needsUserType: session.user.needsUserType,
        isNewUser: session.user.isNewUser,
      };
      
      setUser(userData);
      
      // Store token in localStorage for api-client to access
      const accessToken = session.user.accessToken;
      if (accessToken) {
        setToken(accessToken);
        localStorage.setItem("token", accessToken);
      }
    } else {
      setUser(null);
      setToken(null);
      localStorage.removeItem("token");
    }
  }, [session]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading: status === "loading",
    token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
