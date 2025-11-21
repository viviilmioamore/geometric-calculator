const ShapeSelector = ({ selectedShape, setSelectedShape }) => {
  return (
    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
      <label>Оберіть фігуру: </label>
      <select value={selectedShape} onChange={(e) => setSelectedShape(e.target.value)}>
        <option value="circle">Коло</option>
        <option value="triangle">Трикутник</option>
        <option value="rectangle">Прямокутник</option>
      </select>
    </div>
  );
};

export default ShapeSelector;