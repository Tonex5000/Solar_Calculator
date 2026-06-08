const Result = ({ result, onReset }) => {
  if (!result) {
    return (
      <div className="step result-error">
        <h2>No Results</h2>
        <p>Please go back and complete the form again.</p>
        <button className="btn btn-primary" onClick={onReset}>
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="step result">
      <h2>Your Solar System Results</h2>
      <p className="step-description">Based on your inputs, here are the recommended system specifications:</p>
      
      <div className="results-grid">
        <div className="result-card">
          <div className="result-icon">⚡</div>
          <div className="result-label">Inverter Size</div>
          <div className="result-value">{result.inverter_watts.toLocaleString()} W</div>
        </div>
        
        <div className="result-card">
          <div className="result-icon">🔋</div>
          <div className="result-label">Battery Capacity</div>
          <div className="result-value">{result.battery_ah.toLocaleString()} Ah</div>
        </div>
        
        <div className="result-card">
          <div className="result-icon">☀️</div>
          <div className="result-label">Solar Power</div>
          <div className="result-value">{result.solar_watts.toLocaleString()} W</div>
        </div>
        
        <div className="result-card">
          <div className="result-icon">🔲</div>
          <div className="result-label">Number of Panels</div>
          <div className="result-value">{result.number_of_panels}</div>
        </div>
        
        {result.battery_count && (
          <div className="result-card">
            <div className="result-icon">🔌</div>
            <div className="result-label">Battery Count</div>
            <div className="result-value">{result.battery_count}</div>
            <div className="result-note">(12V 200Ah batteries)</div>
          </div>
        )}
      </div>

      <button className="btn btn-primary" onClick={onReset}>
        Calculate Again
      </button>
    </div>
  );
};

export default Result;