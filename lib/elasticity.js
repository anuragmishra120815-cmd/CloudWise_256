import cloudConfig from "../app/config/cloudConfig";

export function simulateElasticity(traffic) {
  if (!Array.isArray(traffic) || traffic.length !== 24) {
    throw new Error("Traffic must contain exactly 24 values.");
  }

  const capacity = cloudConfig.paas.capacity * cloudConfig.targetUtilisation;

  const minimum = cloudConfig.minimumInstances;
  const delay = cloudConfig.scaleUpDelay;

  const requests = traffic.map(Number);

  if (requests.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("Traffic values must be valid non-negative numbers.");
  }

  const required = requests.map((value) =>
    Math.max(minimum, Math.ceil(value / capacity)),
  );

  const peakInstances = Math.max(...required);

  let currentInstances = minimum;

  const simulation = [];
  const breachHours = [];

  const scheduled = Array(24 + delay + 1).fill(null);

  for (let hour = 0; hour < 24; hour++) {
    // Apply previously scheduled scaling
    if (scheduled[hour] !== null) {
      currentInstances = scheduled[hour];
    }

    const needed = required[hour];

    const availableCapacity = currentInstances * capacity;

    const breach = requests[hour] > availableCapacity;

    if (breach) {
      breachHours.push(hour);
    }

    simulation.push({
      hour,
      traffic: requests[hour],
      required: needed,
      running: currentInstances,
      breach,
    });

    // Schedule scaling after the configured delay
    const nextHour = hour + delay;

    if (nextHour < 24) {
      if (needed > currentInstances) {
        // PaaS adds only one instance at a time
        scheduled[nextHour] = currentInstances + 1;
      } else if (needed < currentInstances) {
        // Scale down to the required number
        scheduled[nextHour] = Math.max(minimum, needed);
      }
    }
  }

  const totalRunning = simulation.reduce((sum, item) => sum + item.running, 0);

  // Count only actual excess instances
  const excessInstances = simulation.reduce(
    (sum, item) => sum + Math.max(0, item.running - item.required),
    0,
  );

  const waste = totalRunning === 0 ? 0 : (excessInstances / totalRunning) * 100;

  const fixedCost = peakInstances * cloudConfig.paas.price * 24;

  const scalingCost = totalRunning * cloudConfig.paas.price;

  const moneySaved = fixedCost - scalingCost;

  return {
    simulation,
    peakInstances,
    fixedCost: Number(fixedCost.toFixed(2)),
    scalingCost: Number(scalingCost.toFixed(2)),
    moneySaved: Number(moneySaved.toFixed(2)),
    waste: Number(waste.toFixed(2)),
    breachHours,
  };
}
