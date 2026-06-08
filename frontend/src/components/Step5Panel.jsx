const Step5Panel = ({ value, onChange, onSubmit, isLoading }) => {
  return (
    <div className="step">
      <h2>Panel Wattage</h2>
      <p className="step-description">Select the wattage of your solar panels.</p>
      <div className="input-group">
        <label>Panel Wattage</label>
        <div className="select-options">
          <label className={`radio-option ${value === '300' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="panel"
              value="300"
              checked={value === '300'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">300W</span>
            <span className="radio-description">Standard panel</span>
          </label>
          <label className={`radio-option ${value === '400' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="panel"
              value="400"
              checked={value === '400'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">400W</span>
            <span className="radio-description">Popular choice</span>
          </label>
          <label className={`radio-option ${value === '550' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="panel"
              value="550"
              checked={value === '550'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">550W</span>
            <span className="radio-description">High efficiency</span>
          </label>
        </div>
      </div>
      <button
        className="btn btn-primary btn-submit"
        onClick={onSubmit}
        disabled={!value || isLoading}
      >
        {isLoading ? 'Calculating...' : 'Calculate Solar System'}
      </button>
    </div>
  );
};

export default Step5Panel;