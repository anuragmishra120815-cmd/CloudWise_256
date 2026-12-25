import cloudConfig from "../app/config/cloudConfig";

export function calculateCosts(workload) {
  const users = Number(workload.users) || 0;
  const storage = Number(workload.storage) || 0;
  const dataOut = Number(workload.dataOut) || 0;

  const traffic = workload.traffic.map(Number);
  const peakTraffic = Math.max(0, ...traffic);

  const hours = cloudConfig.monthHours;
  const utilisation = cloudConfig.targetUtilisation;
  const minimum = cloudConfig.minimumInstances;

  const storageCost = storage * cloudConfig.storage;
  const transferCost = dataOut * cloudConfig.dataTransfer;

  // IaaS: Find the cheapest VM size for peak traffic
  const vmOptions = Object.entries(cloudConfig.iaas)
    .filter(([key]) => key !== "reservedDiscount")
    .map(([name, vm]) => {
      const instances = Math.max(
        minimum,
        Math.ceil(peakTraffic / (vm.capacity * utilisation)),
      );

      return {
        name,
        instances,
        compute: instances * vm.price * hours,
      };
    });

  const bestVM = vmOptions.reduce((best, current) =>
    current.compute < best.compute ? current : best,
  );

  const iaasCompute = bestVM.compute;
  const reservedCompute = iaasCompute * (1 - cloudConfig.iaas.reservedDiscount);

  // PaaS
  const paasInstances = Math.max(
    minimum,
    Math.ceil(peakTraffic / (cloudConfig.paas.capacity * utilisation)),
  );

  const paasCompute = paasInstances * cloudConfig.paas.price * hours;

  // SaaS
  const saasCompute = users * cloudConfig.saas.pricePerUser;

  // On-premise
  const onPremInstances = Math.max(
    minimum,
    Math.ceil(peakTraffic / (cloudConfig.onPremise.capacity * utilisation)),
  );

  const onPremCompute =
    onPremInstances *
    (cloudConfig.onPremise.serverCost / cloudConfig.onPremise.usefulLifeMonths +
      cloudConfig.onPremise.monthlyMaintenance);

  function createOption(name, compute) {
    return {
      name,
      compute: Number(compute.toFixed(2)),
      storage: Number(storageCost.toFixed(2)),
      transfer: Number(transferCost.toFixed(2)),
      total: Number((compute + storageCost + transferCost).toFixed(2)),
    };
  }

  return [
    createOption("On-demand IaaS", iaasCompute),
    createOption("Reserved IaaS", reservedCompute),
    createOption("PaaS", paasCompute),
    createOption("SaaS", saasCompute),
    createOption("On-premise", onPremCompute),
  ];
}
