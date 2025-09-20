import SearchInput from "../molecules/SearchInput";
import UserCard from "../organisms/user/UserCard";
import { useContext } from "react";
import { UserContext } from "../../providers/UserContext";

const users = [ ...Array(10).keys() ].map((val) => {
    return {
        id: val,
        name: "ゆう",
        email: "yuyu@example.com",
        tel: "000-0000-0000",
        company: "株式会社ゆう",
        web: "https://yuu.com",
        image: "https://aikenonline.jp/contents/wp-content/uploads/2025/05/%E3%83%91%E3%82%B0-%E6%80%A7%E6%A0%BC-768x474.png"
    };
});


const User = () => {
    const { userInfo, setUserInfo } = useContext(UserContext);

    // userInfoが存在しない場合は何も表示しない、またはローディング表示
    if (!userInfo) {
      return <div>Loading user...</div>; 
    }
  
    const onClickSwitch = () => {
      // この時点ではuserInfoはnullではないことが保証されている
      setUserInfo({ isAdmin: !userInfo.isAdmin, id: userInfo.id, name: userInfo.name });
    };
    return (
        <div className="flex items-center flex-col px-4">
            <div className="w-full max-w-screen-xl py-4">
                <h1 className="text-2xl font-bold text-center">ユーザー一覧</h1>
            </div>
            <br />
            <div className="bg-emerald-500 text-white hover:bg-emerald-600 rounded-xl p-2">
            <button onClick={onClickSwitch}>切り替え</button>
            </div>
            <div className="w-full max-w-screen-xl py-4">
                <div className="flex justify-center">
                    <SearchInput />
                </div>
                <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {users.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default User