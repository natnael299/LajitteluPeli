import { createContext, useContext } from "react";
import type { AuthUserInfo, User } from "./types";
import type { Dispatch, SetStateAction } from "react";

type AuthContextProp = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  login: (
    userInfo: AuthUserInfo,
    setErr: Dispatch<SetStateAction<string | null>>,
  ) => void;
  logout: () => void;
  reg: (
    userInfo: AuthUserInfo,
    setErr: Dispatch<SetStateAction<string | null>>,
  ) => void;
};

export const AuthContext = createContext<AuthContextProp | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) throw new Error("no context!!");
  return context;
};
