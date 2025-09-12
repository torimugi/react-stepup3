const UserCard = () => {
    return (
        <div>
            <img alt="プロフィール画像" />
            <p>名前</p>
            <dl>
                <dt>メール</dt>
                <dd>test@example.com</dd>
                <dt>TEL</dt>
                <dd>000-0000-0000</dd>
                <dt>会社名</dt>
                <dd>株式会社テスト</dd>
                <dt>WEB</dt>
                <dd>https://test.com</dd>
            </dl>
        </div>
    );
};

export default UserCard;
