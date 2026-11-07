"use strict";

// These four inputs describe what the user has selected.
let systemMode = "cool";
let fanMode = "auto";
let roomTemperature = 30;
let targetTemperature = 22;

const temperatureLimits = {
  room: { min: 0, max: 40 },
  target: { min: 16, max: 30 }
};
const highSpeedThreshold = 10;

// Cache the elements once, rather than searching for them on every click.
const roomOutput = document.querySelector("#room-temperature");
const targetOutput = document.querySelector("#target-temperature");
const thermalCard = document.querySelector("#thermal-card");
const thermalIcon = document.querySelector("#thermal-icon");
const thermalStatus = document.querySelector("#thermal-status");
const fanCard = document.querySelector("#fan-card");
const fanStatus = document.querySelector("#fan-status");
const systemButtons = document.querySelectorAll("[data-system]");
const fanButtons = document.querySelectorAll("[data-fan]");
const temperatureButtons = document.querySelectorAll("[data-temperature]");

function calculateEquipmentState() {
  // Recalculate from Idle so a previous heating/cooling state cannot linger.
  let thermalState = "idle";
  let temperatureGap = 0;

  if (systemMode === "cool" && roomTemperature > targetTemperature) {
    thermalState = "cooling";
    temperatureGap = roomTemperature - targetTemperature;
  } else if (systemMode === "heat" && roomTemperature < targetTemperature) {
    thermalState = "heating";
    temperatureGap = targetTemperature - roomTemperature;
  }
  // Off, equal temperatures, and temperatures beyond the target stay Idle.

  let actualFanSpeed;
  if (fanMode === "low") {
    actualFanSpeed = "low";
  } else if (fanMode === "high") {
    actualFanSpeed = "high";
  } else if (thermalState === "idle") {
    actualFanSpeed = "stopped";
  } else if (temperatureGap >= highSpeedThreshold) {
    actualFanSpeed = "high";
  } else {
    actualFanSpeed = "low";
  }

  return { thermalState, actualFanSpeed };
}

function updateInterface() {
  // All controls use this same calculation and rendering path.
  const { thermalState, actualFanSpeed } = calculateEquipmentState();
  roomOutput.textContent = `${roomTemperature}°C`;
  targetOutput.textContent = `${targetTemperature}°C`;

  systemButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.system === systemMode));
  });
  fanButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.fan === fanMode));
  });
  temperatureButtons.forEach((button) => {
    const kind = button.dataset.temperature;
    const value = kind === "room" ? roomTemperature : targetTemperature;
    const limits = temperatureLimits[kind];
    button.disabled = Number(button.dataset.step) < 0
      ? value <= limits.min
      : value >= limits.max;
  });

  const thermalLabels = { cooling: "Cooling", heating: "Heating", idle: "Idle" };
  const thermalIcons = { cooling: "#snowflake", heating: "#flame", idle: "#power" };
  const fanLabels = { stopped: "Stopped", low: "Running · Low", high: "Running · High" };

  thermalCard.dataset.state = thermalState;
  thermalIcon.setAttribute("href", thermalIcons[thermalState]);
  thermalStatus.textContent = thermalLabels[thermalState];
  fanCard.dataset.speed = actualFanSpeed;
  fanStatus.textContent = fanLabels[actualFanSpeed];
  // CSS reads these data attributes to choose icon color and rotor animation.
}

systemButtons.forEach((button) => {
  button.addEventListener("click", () => {
    systemMode = button.dataset.system;
    updateInterface();
  });
});

fanButtons.forEach((button) => {
  button.addEventListener("click", () => {
    fanMode = button.dataset.fan;
    updateInterface();
  });
});

temperatureButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.temperature;
    const step = Number(button.dataset.step);
    const limits = temperatureLimits[kind];
    const current = kind === "room" ? roomTemperature : targetTemperature;
    // Clamp the value as well as disabling buttons at each range boundary.
    const next = Math.max(limits.min, Math.min(limits.max, current + step));
    if (kind === "room") {
      roomTemperature = next;
    } else {
      targetTemperature = next;
    }
    updateInterface();
  });
});

// Render the initial settings immediately. There is no automatic temperature timer.
updateInterface();
