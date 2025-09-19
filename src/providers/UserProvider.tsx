import React from "react";
import { UserContext, type User } from "./UserContext";
import { useState } from "react";

export const UserProvider = (props: { children: React.ReactNode }) => {
  const { children } = props;

  const [userInfo, setUserInfo] = useState<User>(null);

  return (
    <UserContext.Provider value={{ userInfo, setUserInfo }}>
      {children}
    </UserContext.Provider>
  );
};