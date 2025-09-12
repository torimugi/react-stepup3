interface UserCardProps {
    name: string;
    email: string;
    tel: string;
    company: string;
    web: string;
}

const UserCard = (props: UserCardProps) => {

    return (
        <div>
            <img className="w-32 h-32 rounded-xl object-cover" src="https://aikenonline.jp/contents/wp-content/uploads/2025/05/%E3%83%91%E3%82%B0-%E6%80%A7%E6%A0%BC-768x474.png" alt="プロフィール画像" />
            <p>名前</p>
            <dl className="space-y-4">
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">メール</dt>
                    <dd>{props.email}</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">TEL</dt>
                    <dd>{props.tel}</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">会社名</dt>
                    <dd>株式会社テスト</dd>
                </div>
                <div className="flex flex-row">
                    <dt className="w-24 font-medium">WEB</dt>
                    <dd>https://test.com</dd>
                </div>
            </dl>
        </div>
    );
};

export default UserCard;
