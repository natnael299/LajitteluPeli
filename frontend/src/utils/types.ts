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

export type CategoryProp = {
  id: number;
  nimi: string;
  totalQ?: number;
};

export type MaterialsProp = {
  id: number;
  aihealue_id: number;
  nimi: string;
  astia_id: number;
  selitys: string;
};
