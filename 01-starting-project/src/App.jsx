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
        duration: duration
      };

    return (
        <section id="user-input">
            <div className="input-container">
                <p>
                  <label>Initial Investment</label>
                  <input type="number" value={initialInvestment} onChange={(e) => handleChange('initialInvestment', e.target.value)} />
                </p>
                <p>
                  <label>Annual Investment</label>
                  <input type="number" value={annualInvestment} onChange={(e) => handleChange('annualInvestment', e.target.value)} />
                </p>
                <p>
                  <label>Expected Return </label>
                  <input type="number" value={expectedReturn} onChange={(e) => handleChange('expectedReturn', e.target.value)} />
                </p>
                <p>
                  <label>Duration</label>
                  <input type="number" value={duration} onChange={(e) => handleChange('duration', e.target.value)} />
                </p>
            </div>
        </section>
    );
}

export default App;