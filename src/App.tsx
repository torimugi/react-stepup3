import PrimaryButton from './components/atoms/button/PrimaryButton'
import SecondaryButton from './components/atoms/button/SecondaryButton'
import SearchInput from './components/molecules/SearchInput'
import UserCard from './components/organisms/user/UserCard'

function App() {
  const onClickButton = () => {
  };

  return (
    <div className='p-4'>
      <div className="flex justify-center gap-2">
        <PrimaryButton onClick={onClickButton} >テスト</PrimaryButton>
        <SecondaryButton onClick={onClickButton} >検索</SecondaryButton>
      </div>
      <div className="flex justify-center">
      <SearchInput />
      </div>
      <div className="flex justify-center">
      <UserCard />
      </div>
    </div>
  );
};

export default App
