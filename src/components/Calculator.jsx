import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';


const Calculator = () => {
    const [input, setInput] = useState('0');
    const [previousInput, setPreviousInput] = useState(null);
    const [operator, setOperator] = useState(null);
    const [memory, setMemory] = useState(0);
    const [shouldResetInput, setShouldResetInput] = useState(true);


    const handleNumberClick = (numStr) => {
        if (shouldResetInput) {
            setInput(numStr);
            setShouldResetInput(false);
        } else {

            if (numStr === '.' && input.includes('.')) return;
            setInput(prev => (prev === '0' && numStr !== '.') ? numStr : prev + numStr);
        }
    };

    const handleOperatorClick = (op) => {
        if (previousInput !== null && operator && !shouldResetInput) {
            calculate();
            setPreviousInput(input);
        } else {
            setPreviousInput(input);
        }
        setOperator(op);
        setShouldResetInput(true);
    };

    const calculate = useCallback(() => {
        if (operator === null || previousInput === null) return;

        const prev = parseFloat(previousInput);
        const current = parseFloat(input);
        let result;

        switch (operator) {
            case '+': result = prev + current; break;
            case '−': result = prev - current; break;
            case '×': result = prev * current; break;
            case '÷': result = prev / current; break;
            default: return;
        }

        setInput(String(result));
        setPreviousInput(null);
        setOperator(null);
        setShouldResetInput(true);
    }, [input, operator, previousInput]);


    const handleClear = () => {
        setInput('0');
        setPreviousInput(null);
        setOperator(null);
        setShouldResetInput(true);
    };

    const handleSpecialOperator = (op) => {
        const current = parseFloat(input);
        let result;

        switch (op) {
            case '√': result = Math.sqrt(current); break;
            case '%': result = current / 100; break;
            case '1/x': result = 1 / current; break;
            case '+/−': result = current * -1; break;
            default: return;
        }
        setInput(String(result));
        setShouldResetInput(true);
    }

    const handleMemory = (memOp) => {
        const current = parseFloat(input);
        switch (memOp) {
            case 'M+': setMemory(m => m + current); setShouldResetInput(true); break;
            case 'M-': setMemory(m => m - current); setShouldResetInput(true); break;
            case 'MR': setInput(String(memory)); setShouldResetInput(true); break;
            case 'MC': setMemory(0); break;
            default: return;
        }
    }



    const handleKeyDown = useCallback((e) => {
        const key = e.key;
        if ((key >= '0' && key <= '9') || key === '.') handleNumberClick(key);
        else if (key === '+' || key === '-' || key === '*' || key === '/') {
            e.preventDefault();
            const opMap = { '-': '−', '*': '×', '/': '÷' };
            handleOperatorClick(opMap[key] || key);
        }
        else if (key === 'Enter' || key === '=') calculate();
        else if (key === 'Escape' || key.toLowerCase() === 'c') handleClear();
    }, [calculate, handleClear, handleNumberClick, handleOperatorClick]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);



    const CalcButton = ({ onClick, label, className = '' }) => (
        <button 
            onClick={onClick} 
            className={`btn ${className}`} 
            style={{ 
                height: '40px',  
                fontSize: '1rem' 
            }}
        >
            {label}
        </button>
    );

    const buttonLayout = [
        { label: 'MC', action: () => handleMemory('MC'), style: 'btn-outline-info' },
        { label: 'MR', action: () => handleMemory('MR'), style: 'btn-outline-info' },
        { label: 'M+', action: () => handleMemory('M+'), style: 'btn-info' },
        { label: 'M-', action: () => handleMemory('M-'), style: 'btn-info' },
        { label: 'C', action: handleClear, style: 'btn-danger' },
        '7', '8', '9',
        { label: '÷', action: () => handleOperatorClick('÷'), style: 'btn-warning' },
        { label: '√', action: () => handleSpecialOperator('√'), style: 'btn-warning' },
        '4', '5', '6',
        { label: '×', action: () => handleOperatorClick('×'), style: 'btn-warning' },
        { label: '%', action: () => handleSpecialOperator('%'), style: 'btn-warning' },
        '1', '2', '3',
        { label: '−', action: () => handleOperatorClick('−'), style: 'btn-warning' },
        { label: '1/x', action: () => handleSpecialOperator('1/x'), style: 'btn-warning' },
        '0', '.',
        { label: '+/−', action: () => handleSpecialOperator('+/−'), style: 'btn-secondary' },
        { label: '+', action: () => handleOperatorClick('+'), style: 'btn-warning' },
        { label: '=', action: calculate, style: 'btn-danger' },
    ];


    return (
        <div className="d-flex justify-content-center align-items-center p-2">
            <div className="border border-dark border-2 rounded-3 p-2 bg-dark shadow-lg" 
                style={{ maxWidth: '350px' }} 
            >
                <input
                    type="text"
                    className="form-control form-control-lg text-end mb-2 fs-4"
                    style={{ 
                        fontFamily: 'monospace',
                        height: '50px' 
                    }}
                    value={parseFloat(input).toLocaleString('en', { maximumFractionDigits: 8 })}
                    disabled
                />
                <div className="d-grid gap-1" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
                    {buttonLayout.map((btn, i) => (
                        typeof btn === 'string'
                            ? <CalcButton key={i} onClick={() => handleNumberClick(btn)} label={btn} className="btn-dark" />
                            : <CalcButton key={i} onClick={btn.action} label={btn.label} className={btn.style} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Calculator;
