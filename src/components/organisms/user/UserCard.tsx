import Card from "../../atoms/card/Card";
import UserIconWithName from "../../molecules/user/UserIconWithName";
import { memo } from "react";

interface UserCardProps {
    user: {
        name: string;
        email: string;
        tel: string;
        company: string;
        web: string;
        image: string;
    }
}

const UserCard = memo(({ user }: UserCardProps) => {
    console.log("UserCard");
    return (
        <Card>
            <UserIconWithName image={user.image} name={user.name}/>
            <dl className="space-y-4 mt-4">
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">メール</dt>
                    <dd>{user.email}</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">TEL</dt>
                    <dd>{user.tel}</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">会社名</dt>
                    <dd>{user.company}</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">WEB</dt>
                    <dd>{user.web}</dd>
                </div>
            </dl>
        </Card>
    );
});

export default UserCard;
