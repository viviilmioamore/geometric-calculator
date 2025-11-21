import React, { useState } from 'react';

const UnitConverter = () => {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('cm');
  const [toUnit, setToUnit] = useState('m');
  const [result, setResult] = useState('');

  const conversionFactors = {
    cm: 0.01,
    m: 1,
    km: 1000,
    mm: 0.001,
  };

  const convert = () => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;

    const meters = numValue * conversionFactors[fromUnit];
    const converted = meters / conversionFactors[toUnit];

    setResult(converted.toFixed(4));
  };

  return (
    <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px' }}>
      <h3>Конвертер Одиниць</h3>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Значення"
      />
      <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
        <option value="mm">мм</option>
        <option value="cm">см</option>
        <option value="m">м</option>
        <option value="km">км</option>
      </select>
      →
      <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
        <option value="mm">мм</option>
        <option value="cm">см</option>
        <option value="m">м</option>
        <option value="km">км</option>
      </select>
      <button onClick={convert} style={{ marginLeft: '10px' }}>Конвертувати</button>
      <p style={{ marginTop: '10px' }}>Результат: {result} {toUnit}</p>
    </div>
  );
};

export default UnitConverter;