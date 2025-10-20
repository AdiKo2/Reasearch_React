import { useState } from 'react';
import './App.css';
import { ResultsBox } from './components/ResultsBox';
import { OrderForm } from './components/OrderForm';
import { SearchFormInput, SearchFormInputModel } from './helpers/form';
import { ResultsTable } from './components/ResultsTable';
import { magnaFinencialReports } from './services/FinancialReports';


function App() {
const [text, setText] = useState<string>("HI");
const [formInput, setFormInputText] = useState<SearchFormInput[]>([]);
const handleAddFormInput = async (newInput: SearchFormInput) => {
    // const result = await magnaFinencialReports(newInput.companyName, newInput.language, newInput.keyWord, newInput.years, newInput.quarters);
    // // add the new input to state (or use `result` as needed)
    // console.log("Result from magnaFinencialReports: ", result);
    // setFormInputText(prev => [...prev, newInput]);
} 


 return (
    <main className="p-6">
      <h1>The Reasearch Helper (✦థ ｪ థ)</h1>
      <OrderForm setText={setText} handleAddFormInput={handleAddFormInput}/> 
      <ResultsTable setText={setText} handleAddFormInput={handleAddFormInput} results={formInput}/>
      <ResultsBox text={text} setText={setText} />
    </main>
  );
}

export default App;