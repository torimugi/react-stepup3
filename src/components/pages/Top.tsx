
import SecondaryButton from "../atoms/button/SecondaryButton";
import { useNavigate } from "react-router-dom";

const Top = () => {
    const navigate = useNavigate();

    const onClickAdmin = () => navigate("/users", { state: { isAdmin: true } });
    const onClickAdminGeneral = () => navigate("/users", { state: { isAdmin: false } });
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