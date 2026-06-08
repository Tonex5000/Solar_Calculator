const Step2Backup = ({ value, onChange }) => {
  return (
    <div className="step">
      <h2>Backup Hours</h2>
      <p className="step-description">How many hours do you need the system to run during a power outage?</p>
      <div className="input-group">
        <label htmlFor="backup-hours">Backup Hours (1-12)</label>
        <input
          type="number"
          id="backup-hours"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., 5"
          min="1"
          max="12"
          autoFocus
        />
        <span className="hint">Typical values: 4-8 hours</span>
      </div>
    </div>
  );
};

export default Step2Backup;