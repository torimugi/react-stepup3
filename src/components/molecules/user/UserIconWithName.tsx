import { useContext } from "react";
// インポート元をUserProvider.tsxからUserContext.tsxに変更
import { UserContext } from "../../../providers/UserContext"; 
import { memo } from "react";

const UserIconWithName = memo((props: { image: string; name: string; }) => {
    console.log("UserIconWithName");

    const { image, name } = props; 
    const { userInfo } = useContext(UserContext);
    const isAdmin = userInfo ? userInfo.isAdmin : false;

    return (
        <div>
            <div className="flex justify-center p-2">
            <img className="w-32 h-32 rounded-full object-cover" src={image}  />
            </div>
            <div className="flex justify-center flex-col items-center text-2xl font-bold text-green-800">
            <p>{name}</p>
            {isAdmin && <p className="text-sm text-gray-500">編集</p>}
            </div>
        </div>
    )
});

export default UserIconWithName;