const Step3Voltage = ({ value, onChange }) => {
  return (
    <div className="step">
      <h2>Battery Voltage</h2>
      <p className="step-description">Select your system voltage.</p>
      <div className="input-group">
        <label>Battery Voltage</label>
        <div className="select-options">
          <label className={`radio-option ${value === '12' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="voltage"
              value="12"
              checked={value === '12'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">12V</span>
            <span className="radio-description">Small systems</span>
          </label>
          <label className={`radio-option ${value === '24' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="voltage"
              value="24"
              checked={value === '24'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">24V</span>
            <span className="radio-description">Medium systems</span>
          </label>
          <label className={`radio-option ${value === '48' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="voltage"
              value="48"
              checked={value === '48'}
              onChange={(e) => onChange(e.target.value)}
            />
            <span className="radio-label">48V</span>
            <span className="radio-description">Large systems</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Step3Voltage;