import React, { useState, useEffect } from 'react';

const Temperature_converter = () => {
    const [temperature, setTemperature] = useState('');
    const [fromUnit, setFromUnit] = useState('Celsius');
    const [toUnit, setToUnit] = useState('Fahrenheit');
    const [convertedTemp, setConvertedTemp] = useState('');
    const [conversionHistory, setConversionHistory] = useState([]);
    const [isMobile, setIsMobile] = useState(false);

    // Check screen size on component mount and resize
    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => {
            window.removeEventListener('resize', checkScreenSize);
        };
    }, []);

    const styles = {
        container: {
            maxWidth: isMobile ? '90%' : '600px',
            margin: isMobile ? '20px auto' : '50px auto',
            padding: isMobile ? '20px' : '30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            minHeight: 'auto',
            overflow: 'hidden'
        },
        heading: {
            textAlign: 'center',
            marginBottom: isMobile ? '20px' : '30px',
            fontSize: isMobile ? '1.8em' : '2.5em',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
            lineHeight: '1.2'
        },
        inputSection: {
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: isMobile ? '15px' : '20px',
            marginBottom: isMobile ? '20px' : '30px'
        },
        inputGroup: {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            width: isMobile ? '100%' : 'auto'
        },
        label: {
            marginBottom: '8px',
            fontWeight: 'bold',
            fontSize: isMobile ? '1em' : '1.1em'
        },
        temperatureInput: {
            padding: isMobile ? '10px' : '12px',
            border: 'none',
            borderRadius: '10px',
            fontSize: isMobile ? '1em' : '1.1em',
            marginBottom: '10px',
            background: 'rgba(255, 255, 255, 0.9)',
            width: '100%',
            boxSizing: 'border-box'
        },
        resultInput: {
            padding: isMobile ? '10px' : '12px',
            border: 'none',
            borderRadius: '10px',
            fontSize: isMobile ? '1em' : '1.1em',
            marginBottom: '10px',
            background: 'rgba(255, 255, 255, 0.7)',
            fontWeight: 'bold',
            width: '100%',
            boxSizing: 'border-box'
        },
        unitSelect: {
            padding: isMobile ? '10px' : '12px',
            border: 'none',
            borderRadius: '10px',
            fontSize: isMobile ? '1em' : '1.1em',
            background: 'rgba(255, 255, 255, 0.9)',
            width: '100%',
            boxSizing: 'border-box'
        },
        swapBtn: {
            background: 'rgba(255, 255, 255, 0.2)',
            border: '2px solid white',
            borderRadius: '50%',
            width: isMobile ? '45px' : '50px',
            height: isMobile ? '45px' : '50px',
            fontSize: isMobile ? '1.2em' : '1.5em',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            alignSelf: isMobile ? 'center' : 'center',
            margin: isMobile ? '10px 0' : '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        },
        buttonGroup: {
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '10px' : '15px',
            justifyContent: 'center',
            marginBottom: isMobile ? '20px' : '30px',
            width: '100%'
        },
        convertBtn: {
            padding: isMobile ? '12px 20px' : '15px 30px',
            border: 'none',
            borderRadius: '10px',
            fontSize: isMobile ? '1em' : '1.1em',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: '#4CAF50',
            color: 'white',
            width: isMobile ? '100%' : 'auto',
            flex: isMobile ? 'none' : 1
        },
        resetBtn: {
            padding: isMobile ? '12px 20px' : '15px 30px',
            border: 'none',
            borderRadius: '10px',
            fontSize: isMobile ? '1em' : '1.1em',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: '#ff6b6b',
            color: 'white',
            width: isMobile ? '100%' : 'auto',
            flex: isMobile ? 'none' : 1
        },
        historySection: {
            background: 'rgba(255, 255, 255, 0.1)',
            padding: isMobile ? '15px' : '20px',
            borderRadius: '10px',
            marginBottom: isMobile ? '15px' : '20px',
            fontSize: isMobile ? '0.9em' : '1em'
        },
        historyHeading: {
            marginBottom: isMobile ? '10px' : '15px',
            textAlign: 'center',
            fontSize: isMobile ? '1.1em' : '1.3em'
        },
        historyList: {
            listStyle: 'none',
            padding: '0',
            margin: '0'
        },
        historyItem: {
            padding: isMobile ? '6px' : '8px',
            margin: '5px 0',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '5px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: isMobile ? '0.85em' : '1em'
        },
        time: {
            fontSize: isMobile ? '0.8em' : '0.9em',
            opacity: '0.8'
        },
        formulaInfo: {
            background: 'rgba(255, 255, 255, 0.1)',
            padding: isMobile ? '15px' : '20px',
            borderRadius: '10px',
            fontSize: isMobile ? '0.85em' : '1em'
        },
        formulaHeading: {
            textAlign: 'center',
            marginBottom: isMobile ? '10px' : '15px',
            fontSize: isMobile ? '1.1em' : '1.3em'
        },
        formulaText: {
            margin: isMobile ? '6px 0' : '8px 0',
            fontFamily: 'Courier New, monospace',
            fontSize: isMobile ? '0.8em' : '0.9em',
            lineHeight: '1.4'
        }
    };

    const handleConvert = () => {
        if (temperature === '' || isNaN(temperature)) {
            alert('Please enter a valid number');
            return;
        }

        const tempValue = parseFloat(temperature);
        let result;

        // Convert to Celsius first, then to target unit
        let tempInCelsius;

        // Convert input to Celsius
        switch (fromUnit) {
            case 'Celsius':
                tempInCelsius = tempValue;
                break;
            case 'Fahrenheit':
                tempInCelsius = (tempValue - 32) * 5/9;
                break;
            case 'Kelvin':
                tempInCelsius = tempValue - 273.15;
                break;
            default:
                tempInCelsius = tempValue;
        }

        // Convert from Celsius to target unit
        switch (toUnit) {
            case 'Celsius':
                result = tempInCelsius;
                break;
            case 'Fahrenheit':
                result = (tempInCelsius * 9/5) + 32;
                break;
            case 'Kelvin':
                result = tempInCelsius + 273.15;
                break;
            default:
                result = tempInCelsius;
        }

        const roundedResult = Math.round(result * 100) / 100;
        setConvertedTemp(roundedResult);

        // Add to history
        const historyItem = {
            from: `${temperature}° ${fromUnit.charAt(0)}`,
            to: `${roundedResult}° ${toUnit.charAt(0)}`,
            timestamp: new Date().toLocaleTimeString()
        };
        
        setConversionHistory(prev => [historyItem, ...prev.slice(0, 4)]); // Keep last 5 conversions
    };

    const handleSwap = () => {
        setFromUnit(toUnit);
        setToUnit(fromUnit);
        setTemperature(convertedTemp);
        setConvertedTemp(temperature);
    };

    const handleReset = () => {
        setTemperature('');
        setConvertedTemp('');
        setFromUnit('Celsius');
        setToUnit('Fahrenheit');
        setConversionHistory([]);
    };

    // Add hover effects dynamically
    const handleMouseEnter = (e) => {
        if (e.target.type === 'button' && !isMobile) {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        }
    };

    const handleMouseLeave = (e) => {
        if (e.target.type === 'button') {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
        }
    };

    const handleSwapHover = (e) => {
        if (!isMobile) {
            e.target.style.transform = 'rotate(180deg)';
            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
        }
    };

    const handleSwapLeave = (e) => {
        if (!isMobile) {
            e.target.style.transform = 'rotate(0deg)';
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>🌡️ Temperature Converter</h1>
            
            <div style={styles.inputSection}>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>From:</label>
                    <input 
                        type="number" 
                        value={temperature}
                        onChange={(e) => setTemperature(e.target.value)}
                        placeholder="Enter temperature"
                        style={styles.temperatureInput}
                    />
                    <select 
                        value={fromUnit} 
                        onChange={(e) => setFromUnit(e.target.value)}
                        style={styles.unitSelect}
                    >
                        <option value="Celsius">Celsius (°C)</option>
                        <option value="Fahrenheit">Fahrenheit (°F)</option>
                        <option value="Kelvin">Kelvin (K)</option>
                    </select>
                </div>

                <button 
                    style={styles.swapBtn}
                    onClick={handleSwap}
                    onMouseEnter={handleSwapHover}
                    onMouseLeave={handleSwapLeave}
                    title="Swap units"
                >
                    🔄
                </button>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>To:</label>
                    <input 
                        type="number" 
                        value={convertedTemp}
                        readOnly
                        placeholder="Converted temperature"
                        style={styles.resultInput}
                    />
                    <select 
                        value={toUnit} 
                        onChange={(e) => setToUnit(e.target.value)}
                        style={styles.unitSelect}
                    >
                        <option value="Celsius">Celsius (°C)</option>
                        <option value="Fahrenheit">Fahrenheit (°F)</option>
                        <option value="Kelvin">Kelvin (K)</option>
                    </select>
                </div>
            </div>

            <div style={styles.buttonGroup}>
                <button 
                    onClick={handleConvert} 
                    style={styles.convertBtn}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    Convert
                </button>
                <button 
                    onClick={handleReset} 
                    style={styles.resetBtn}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    Reset
                </button>
            </div>

            {conversionHistory.length > 0 && (
                <div style={styles.historySection}>
                    <h3 style={styles.historyHeading}>Recent Conversions:</h3>
                    <ul style={styles.historyList}>
                        {conversionHistory.map((item, index) => (
                            <li key={index} style={styles.historyItem}>
                                <span>{item.from} → {item.to}</span>
                                <span style={styles.time}>({item.timestamp})</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div style={styles.formulaInfo}>
                <h3 style={styles.formulaHeading}>Conversion Formulas:</h3>
                <p style={styles.formulaText}>• Celsius to Fahrenheit: (°C × 9/5) + 32</p>
                <p style={styles.formulaText}>• Fahrenheit to Celsius: (°F - 32) × 5/9</p>
                <p style={styles.formulaText}>• Celsius to Kelvin: °C + 273.15</p>
                <p style={styles.formulaText}>• Kelvin to Celsius: K - 273.15</p>
            </div>
        </div>
    );
};

export default Temperature_converter;