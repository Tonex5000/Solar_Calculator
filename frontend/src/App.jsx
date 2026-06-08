import { useState } from 'react';
import Step1Load from './components/Step1Load';
import Step2Backup from './components/Step2Backup';
import Step3Voltage from './components/Step3Voltage';
import Step4Charging from './components/Step4Charging';
import Step5Panel from './components/Step5Panel';
import Result from './components/Result';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    load: '',
    backup_hours: '',
    battery_voltage: '',
    charging_hours: '',
    panel_wattage: '',
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const totalSteps = 6;

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.load !== '' && parseFloat(formData.load) > 0;
      case 2:
        return formData.backup_hours !== '' && parseFloat(formData.backup_hours) >= 1 && parseFloat(formData.backup_hours) <= 12;
      case 3:
        return formData.battery_voltage !== '';
      case 4:
        return formData.charging_hours !== '' && parseFloat(formData.charging_hours) >= 1 && parseFloat(formData.charging_hours) <= 12;
      case 5:
        return formData.panel_wattage !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);

    const payload = {
      load: parseFloat(formData.load),
      backup_hours: parseFloat(formData.backup_hours),
      battery_voltage: parseInt(formData.battery_voltage),
      charging_hours: parseFloat(formData.charging_hours),
      panel_wattage: parseInt(formData.panel_wattage),
    };

    try {
      const response = await fetch('http://localhost:8000/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to calculate. Please check your inputs.');
      }

      const data = await response.json();
      setResult(data);
      setCurrentStep(6);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFormData({
      load: '',
      backup_hours: '',
      battery_voltage: '',
      charging_hours: '',
      panel_wattage: '',
    });
    setResult(null);
    setError(null);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Load
            value={formData.load}
            onChange={(val) => updateFormData('load', val)}
          />
        );
      case 2:
        return (
          <Step2Backup
            value={formData.backup_hours}
            onChange={(val) => updateFormData('backup_hours', val)}
          />
        );
      case 3:
        return (
          <Step3Voltage
            value={formData.battery_voltage}
            onChange={(val) => updateFormData('battery_voltage', val)}
          />
        );
      case 4:
        return (
          <Step4Charging
            value={formData.charging_hours}
            onChange={(val) => updateFormData('charging_hours', val)}
          />
        );
      case 5:
        return (
          <Step5Panel
            value={formData.panel_wattage}
            onChange={(val) => updateFormData('panel_wattage', val)}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        );
      case 6:
        return <Result result={result} onReset={handleReset} />;
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Solar System Sizing Calculator</h1>

        {currentStep <= 5 && (
          <div className="step-indicator">
            Step {currentStep} of {totalSteps - 1}
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${((currentStep) / (totalSteps - 1)) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className="step-content">{renderStep()}</div>

        {error && <div className="error-message">{error}</div>}

        {currentStep <= 5 && (
          <div className="navigation">
            {currentStep > 1 && (
              <button className="btn btn-secondary" onClick={handleBack}>
                Back
              </button>
            )}
            {currentStep < 5 && (
              <button
                className="btn btn-primary"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
