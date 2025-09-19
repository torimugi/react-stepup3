import { createContext } from "react";

export type User = {
  id: number;
  name: string;
  isAdmin: boolean;
} | null;

export type UserContextType = {
  userInfo: User;
  setUserInfo: (user: User) => void;
};

export const UserContext = createContext<UserContextType>({
  userInfo: null,
  setUserInfo: () => {},
});