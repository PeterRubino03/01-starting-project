import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';

function App() {
    const [initialInvestment, setIntialInvestment] = useState('');
    const [annualInvestment, setAnnualInvestment] = useState('');
    const [expectedReturn, setExpectedReturn] = useState('');
    const [duration, setDuration] = useState('');

    function handleChange(Inputidentifier, value) {
        if (Inputidentifier === 'initialInvestment') {
            setIntialInvestment(value);
        } else if (Inputidentifier === 'annualInvestment') {
            setAnnualInvestment(value);
        } else if (Inputidentifier === 'expectedReturn') {
            setExpectedReturn(value);
        } else if (Inputidentifier === 'duration') {
            setDuration(value);
        }
      }

      const userInput = {
        initialInvestment: initialInvestment,
        annualInvestment: annualInvestment,
        expectedReturn: expectedReturn,
        duration: duration,
      };

    return (
        <div>
            <Header />
            <UserInput userInput={userInput} onChange={handleChange} />
        </div>
    );
}

export default App;