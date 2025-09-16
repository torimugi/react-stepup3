import PrimaryButton from './components/atoms/button/PrimaryButton'
import SecondaryButton from './components/atoms/button/SecondaryButton'
import SearchInput from './components/molecules/SearchInput'
import UserCard from './components/organisms/user/UserCard'
import DefaultLayout from './components/templates/DefaultLayout'
import { BrowserRouter } from 'react-router-dom'

function App() {
  const onClickButton = () => {
  };

  const user = {
    name: "ゆう",
    email: "yuyu@example.com",
    tel: "000-0000-0000",
    company: "株式会社ゆう",
    web: "https://yuu.com",
    image: "https://aikenonline.jp/contents/wp-content/uploads/2025/05/%E3%83%91%E3%82%B0-%E6%80%A7%E6%A0%BC-768x474.png"
};

  return (
    <div className='bg-amber-400'>
      <BrowserRouter>
      <DefaultLayout>
      <div className="flex justify-center gap-2">
        <PrimaryButton onClick={onClickButton} >テスト</PrimaryButton>
        <SecondaryButton onClick={onClickButton} >検索</SecondaryButton>
      </div>
      <div className="flex justify-center">
      <SearchInput />
      </div>
      <div className="flex justify-center p-4">
      <UserCard user={user}/>
      </div>
    </DefaultLayout>
    </BrowserRouter>
    </div>
  );
};

export default App
