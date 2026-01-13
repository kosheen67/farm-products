import './App.css';
import PageWrapper from './components/PageWrapper/PageWrapper';
import compareList from './mocks/compareList';

function App(props) {
  return (
    <PageWrapper compareList={compareList} />
  );
}

export default App;
