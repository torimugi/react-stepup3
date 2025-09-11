import PrimaryButton from './components/atoms/button/PrimaryButton'


function App() {
  const onClickButton = () => {
    console.log('クリックされました');
  };

  return (
    <div>
      <PrimaryButton onClick={onClickButton} className="bg-blue-500">テスト８</PrimaryButton>
    </div>
  );
};




export default App
