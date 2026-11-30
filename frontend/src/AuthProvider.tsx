import React, { useState } from "react";
import { AuthContext } from "./utils/auth";
import type { User } from "./utils/types";

type AuthProviderProp = {
  children: React.ReactNode;
};
function AuthProvider({ children }: AuthProviderProp) {
  const [user, setUser] = useState<User | null>(null);
  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>;
}

export default AuthProvider;
