import { createContext } from "react";

export type UserContextType = {
  contextName: string;
};

// このファイルではContextの作成とエクスポートのみを行う
export const UserContext = createContext<UserContextType>({ contextName: "" });