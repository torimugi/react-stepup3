import SecondaryButton from "../atoms/button/SecondaryButton";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../providers/UserContext";

export const Top = () => {
  const navigate = useNavigate();
  const { setUserInfo } = useContext(UserContext);

  const onClickAdmin = () => {
    // 適切なidとnameを設定する
    setUserInfo({ id: 1, name: "管理者", isAdmin: true });
    navigate("/users");
  };

  const onClickAdminGeneral = () => {
    // 適切なidとnameを設定する
    setUserInfo({ id: 2, name: "一般ユーザー", isAdmin: false });
    navigate("/users");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-center py-4">TOPページです</h1>
      <div className="flex justify-center gap-4">
        <SecondaryButton onClick={onClickAdmin}>管理者ユーザー</SecondaryButton>
        <SecondaryButton onClick={onClickAdminGeneral}>一般ユーザー</SecondaryButton>
      </div>
    </div>
  );
};

export default Top;