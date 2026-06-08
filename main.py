from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from math import ceil

app = FastAPI(
    title="Solar System Sizing Calculator API",
    description="API for calculating solar system components based on load requirements",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SolarCalculationRequest(BaseModel):
    load: float = Field(..., gt=0, description="Total load in watts")
    backup_hours: float = Field(..., ge=1, le=12, description="Number of hours the system should run (1-12)")
    battery_voltage: int = Field(..., description="System voltage (12, 24, or 48)")
    charging_hours: float = Field(..., ge=1, le=12, description="Number of hours available to charge battery (1-12)")
    panel_wattage: int = Field(..., gt=0, description="Wattage of a single solar panel (e.g., 300, 400, 550)")

    @field_validator("battery_voltage")
    @classmethod
    def validate_battery_voltage(cls, v: int) -> int:
        if v not in [12, 24, 48]:
            raise ValueError("battery_voltage must be 12, 24, or 48")
        return v

    @field_validator("load", "backup_hours", "charging_hours", "panel_wattage")
    @classmethod
    def validate_positive_values(cls, v: float, info) -> float:
        if v <= 0:
            raise ValueError(f"{info.field_name} must be positive")
        return v


class SolarCalculationResponse(BaseModel):
    inverter_watts: float = Field(..., description="Required inverter size in watts")
    battery_ah: float = Field(..., description="Required battery capacity in Ah")
    solar_watts: float = Field(..., description="Required solar panel capacity in watts")
    number_of_panels: int = Field(..., description="Number of solar panels required")
    battery_count: int = Field(..., description="Number of 12V 200Ah batteries required")


@app.get("/")
def root():
    """Health check endpoint."""
    return {"status": "healthy", "service": "Solar System Sizing Calculator API"}


@app.post("/calculate", response_model=SolarCalculationResponse)
def calculate_solar_system(request: SolarCalculationRequest):
    """
    Calculate solar system sizing based on load requirements.
    
    Performs the following calculations:
    1. Energy required (Wh) = load * backup_hours
    2. Battery capacity (Ah) = energy_with_losses / battery_voltage
    3. Inverter size (W) = load * 1.25 (25% safety margin)
    4. Solar watts required = energy_with_losses / charging_hours
    5. Number of panels = ceil(solar_watts / panel_wattage)
    6. Battery count (12V 200Ah) = ceil(battery_ah / 200)
    """
    load = request.load
    backup_hours = request.backup_hours
    battery_voltage = request.battery_voltage
    charging_hours = request.charging_hours
    panel_wattage = request.panel_wattage

    # Calculate base energy requirement
    energy_wh = load * backup_hours

    # Add 20% system loss
    energy_wh_adjusted = energy_wh * 1.2

    # Battery capacity (Ah) using adjusted energy
    battery_ah = energy_wh_adjusted / battery_voltage

    # Inverter size with 25% safety margin
    inverter_watts = load * 1.25

    # Solar watts required using adjusted energy
    solar_watts = energy_wh_adjusted / charging_hours

    # Number of panels
    number_of_panels = ceil(solar_watts / panel_wattage)

    # Battery count (assuming 12V 200Ah batteries)
    battery_count = ceil(battery_ah / 200)

    return SolarCalculationResponse(
        inverter_watts=round(inverter_watts, 2),
        battery_ah=round(battery_ah, 2),
        solar_watts=round(solar_watts, 2),
        number_of_panels=number_of_panels,
        battery_count=battery_count,
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)