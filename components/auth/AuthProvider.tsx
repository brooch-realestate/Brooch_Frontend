"use client";

import { SessionProvider } from "next-auth/react";
import { AuthProvider as CustomAuthProvider } from "@/lib/auth-context";
import { ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider>
      <CustomAuthProvider>{children}</CustomAuthProvider>
    </SessionProvider>
  );
}
