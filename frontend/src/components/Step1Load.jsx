const Step1Load = ({ value, onChange }) => {
  return (
    <div className="step">
      <h2>Enter Your Load</h2>
      <p className="step-description">Enter the total power consumption of your appliances in watts.</p>
      <div className="input-group">
        <label htmlFor="load">Load (Watts)</label>
        <input
          type="number"
          id="load"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., 1000"
          min="1"
          autoFocus
        />
        <span className="hint">Enter the total watts of all appliances you want to power</span>
      </div>
    </div>
  );
};

export default Step1Load;