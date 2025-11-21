const ResultDisplay = ({ result }) => {
  if (!result) return null;

  return (
    <div
      style={{
        marginTop: '30px',
        padding: '20px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        textAlign: 'center',
        backdropFilter: 'blur(10px)',
        animation: 'fadeInUp 0.5s ease-out'
      }}
    >
      <h3>{result.label}:</h3>
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>
        {result.result} {result.unit}
      </p>
    </div>
  );
};

export default ResultDisplay;