import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';

function App() {
    const [userInput, setUserInput] = useState({
        initialInvestment: '',
        annualInvestment: '',
        expectedReturn: '',
        duration: ''
    });

    function handleChange(Inputidentifier, value) {
        setUserInput((prevInput) => {
            return {
                ...prevInput,
                [Inputidentifier]: value
            };
        }); 
      }

    return (
        <div>
            <Header />
            <UserInput userInput={userInput} onChange={handleChange} />
        </div>
    );
}

export default App;