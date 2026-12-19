import { useState } from 'react';   
import Input from './Input.jsx';    

export default function UserInput() {
    const [userInput, setUserInput] = useState({
        initialInvestment: '',
        annualInvestment: '',
        expectedReturn: '',
        duration: ''
    });
}