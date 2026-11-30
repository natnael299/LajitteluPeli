import { createContext, useContext } from "react";
import type { User } from "./types";
import type { Dispatch, SetStateAction } from "react";
type AuthContextProp = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
};

export const AuthContext = createContext<AuthContextProp | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) return;
  return context;
};
