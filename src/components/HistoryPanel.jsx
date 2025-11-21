import React, { useState, useEffect } from 'react';

const HistoryPanel = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('calcHistory');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const addToHistory = (entry) => {
    const newHistory = [entry, ...history.slice(0, 9)]; // зберігаємо останні 10
    setHistory(newHistory);
    localStorage.setItem('calcHistory', JSON.stringify(newHistory));
  };

  // Ми будемо передавати цю функцію в Calculator.jsx
  window.addCalcToHistory = addToHistory;

  return (
    <div style={{ marginTop: '30px', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px' }}>
      <h3>Історія Обчислень</h3>
      <ul style={{ textAlign: 'left' }}>
        {history.map((item, index) => (
          <li key={index}>
            {item.shape}: {item.result} {item.unit}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryPanel;