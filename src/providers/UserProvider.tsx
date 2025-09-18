import React from "react";
// 先ほど作成したファイルからUserContextをインポートする
import { UserContext } from "./UserContext"; 

export const UserProvider = (props: { children: React.ReactNode }) => {
    const { children } = props;
    const contextName = "ゆう";

    return (
        // インポートしたUserContextのProviderを使用する
        <UserContext.Provider value={{ contextName }}>
            {children}
        </UserContext.Provider>
    );
};