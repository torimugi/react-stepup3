import PrimaryButton from './components/atoms/button/PrimaryButton'
import SecondaryButton from './components/atoms/button/SecondaryButton'

function App() {
  const onClickButton = () => {
  };

  return (
    <div>
      <PrimaryButton onClick={onClickButton} >テスト</PrimaryButton>
      <SecondaryButton onClick={onClickButton} >検索</SecondaryButton>
    </div>
  );
};




export default App
