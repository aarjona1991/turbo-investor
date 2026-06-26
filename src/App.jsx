import Header from '../components/header/Header';
import UserInput from '../components/input-group/UserInput';
import Results from '../components/results/Results';
import { useState } from 'react';
import { calculateInvestmentResults } from './util/investment';
function App() {
  const [results, setResults] = useState([]);
  const [userInput, setUserInput] = useState({
    'current-savings': 10000,
    'yearly-contribution': 1200,
    'expected-return': 7,
    'duration': 10,
  });
  const calculateHandler = (userInput) => {
    setResults(calculateInvestmentResults({
      initialInvestment: userInput['current-savings'],
      annualInvestment: userInput['yearly-contribution'],
      expectedReturn: userInput['expected-return'],
      duration: userInput['duration'],
    }));
  };
  const clearRowByYearHandler = (year) => {
    setResults(results.filter((result) => result.year !== year));
  };
  const clearHandler = () => {
    setResults([]);
  };
  return (
    <>
      <Header />
      <UserInput userInput={userInput} setUserInput={setUserInput} onCalculate={calculateHandler} />
      <Results results={results} clearRowByYearHandler={clearRowByYearHandler} clearHandler={clearHandler} />
    </>
  )
}

export default App
