export type User = {
  id: number;
  username: string;
  email: string;
  role: "admin" | "user";
};

export type AuthUserInfo = {
  username?: string;
  email: string;
  password: string;
};
