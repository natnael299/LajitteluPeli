import React, {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { AuthContext } from "./utils/auth";
import type { AuthUserInfo, User } from "./utils/types";
import { api } from "./utils/api";

type AuthProviderProp = {
  children: React.ReactNode;
};
function AuthProvider({ children }: AuthProviderProp) {
  const [user, setUser] = useState<User | null>(null);

  //fetchs a logged in users info on mount
  useEffect(() => {
    api.get("/").then((res) => {
      setUser(res.data);
    });
  }, []);

  //login functionality
  const login = (
    userInfo: AuthUserInfo,
    setErr: Dispatch<SetStateAction<string | null>>,
  ) => {
    api
      .post("/login", userInfo)
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        setErr("Wrong email or password!!");
      });
  };

  //logout functionality
  const logout = () => {
    api.get("/logout").then(() => {
      setUser(null);
    });
  };

  //reg functionality
  const reg = (
    userInfo: AuthUserInfo,
    setErr: Dispatch<SetStateAction<string | null>>,
  ) => {
    api
      .post("/reg", userInfo)
      .then((res) => {
        setUser(res.data);
      })
      .catch(() => {
        setErr("error, try again!!");
      });
  };
  return (
    <AuthContext value={{ user, setUser, login, logout, reg }}>
      {children}
    </AuthContext>
  );
}

export default AuthProvider;
