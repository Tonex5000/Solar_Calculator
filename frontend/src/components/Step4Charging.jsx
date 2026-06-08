const Step4Charging = ({ value, onChange }) => {
  return (
    <div className="step">
      <h2>Charging Hours</h2>
      <p className="step-description">How many hours of sunlight are available to charge the batteries?</p>
      <div className="input-group">
        <label htmlFor="charging-hours">Charging Hours (1-12)</label>
        <input
          type="number"
          id="charging-hours"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., 6"
          min="1"
          max="12"
          autoFocus
        />
        <span className="hint">Typical: 4-6 hours. This affects how many panels you need.</span>
      </div>
    </div>
  );
};

export default Step4Charging;