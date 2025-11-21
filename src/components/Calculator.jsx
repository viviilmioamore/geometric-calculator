import React, { useState } from 'react';
import ShapeSelector from './ShapeSelector';
import ResultDisplay from './ResultDisplay';
import ThreeScene from './ThreeScene';
import HistoryPanel from './HistoryPanel';

const Calculator = () => {
  const [selectedShape, setSelectedShape] = useState('circle');
  const [values, setValues] = useState({
    radius: '',
    sideA: '',
    sideB: '',
    sideC: '',
    height: '',
    base: '',
    length: '',
    width: '',
    depth: '',
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const calculate = () => {
    let res = null;
    let unit = 'одиниць²';
    let label = '';

    switch (selectedShape) {
      case 'circle':
        res = Math.PI * Math.pow(parseFloat(values.radius) || 0, 2);
        label = 'Площа кола';
        unit = 'см²';
        break;
      case 'triangle':
        res = (parseFloat(values.base) || 0) * (parseFloat(values.height) || 0) / 2;
        label = 'Площа трикутника';
        unit = 'см²';
        break;
      case 'rectangle':
        res = (parseFloat(values.sideA) || 0) * (parseFloat(values.sideB) || 0);
        label = 'Площа прямокутника';
        unit = 'см²';
        break;
      case 'cube':
        res = 6 * Math.pow(parseFloat(values.sideA) || 0, 2);
        label = 'Площа поверхні куба';
        unit = 'см²';
        break;
      case 'sphere':
        res = 4 * Math.PI * Math.pow(parseFloat(values.radius) || 0, 2);
        label = 'Площа сфери';
        unit = 'см²';
        break;
      case 'trapezoid':
        res = ((parseFloat(values.sideA) + parseFloat(values.sideB)) / 2) * (parseFloat(values.height) || 0);
        label = 'Площа трапеції';
        unit = 'см²';
        break;
      default:
        break;
    }

    if (res !== null) {
      const resultObj = { label, result: res.toFixed(2), unit, shape: selectedShape };
      setResult(resultObj);

      if (window.addCalcToHistory) {
        window.addCalcToHistory(resultObj);
      }
    }
  };

  return (
    <div className="calculator-container">
      <h1>Геометричний Калькулятор</h1>

      <ShapeSelector selectedShape={selectedShape} setSelectedShape={setSelectedShape} />

      <ThreeScene shape={selectedShape} />

      <div className="input-section">
        {selectedShape === 'circle' && (
          <div>
            <label>Радіус (r): </label>
            <input name="radius" value={values.radius} onChange={handleChange} />
          </div>
        )}
        {selectedShape === 'triangle' && (
          <div>
            <label>Основа (a): </label>
            <input name="base" value={values.base} onChange={handleChange} />
            <label>Висота (h): </label>
            <input name="height" value={values.height} onChange={handleChange} />
          </div>
        )}
        {selectedShape === 'rectangle' && (
          <div>
            <label>Ширина (a): </label>
            <input name="sideA" value={values.sideA} onChange={handleChange} />
            <label>Висота (b): </label>
            <input name="sideB" value={values.sideB} onChange={handleChange} />
          </div>
        )}
        {selectedShape === 'cube' && (
          <div>
            <label>Ребро (a): </label>
            <input name="sideA" value={values.sideA} onChange={handleChange} />
          </div>
        )}
        {selectedShape === 'sphere' && (
          <div>
            <label>Радіус (r): </label>
            <input name="radius" value={values.radius} onChange={handleChange} />
          </div>
        )}
        {selectedShape === 'trapezoid' && (
          <div>
            <label>Основа 1 (a): </label>
            <input name="sideA" value={values.sideA} onChange={handleChange} />
            <label>Основа 2 (b): </label>
            <input name="sideB" value={values.sideB} onChange={handleChange} />
            <label>Висота (h): </label>
            <input name="height" value={values.height} onChange={handleChange} />
          </div>
        )}

        <button onClick={calculate} style={{ marginTop: '20px', padding: '10px 20px' }}>
          Розрахувати
        </button>
      </div>

      <ResultDisplay result={result} />

      <HistoryPanel />
    </div>
  );
};

export default Calculator;