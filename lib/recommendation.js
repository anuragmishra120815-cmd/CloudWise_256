export function getRecommendation(workload) {
  let serviceModel;
  let serviceReason;

  // Service Model Recommendation
  if (workload.osControl === "Yes") {
    serviceModel = "IaaS";
    serviceReason =
      "IaaS is recommended because the workload requires OS-level control and infrastructure customization.";
  } else if (Number(workload.users) >= 1000) {
    serviceModel = "SaaS";
    serviceReason =
      "SaaS is recommended for a large user base when OS-level control is not required and a ready-to-use application is suitable.";
  } else {
    serviceModel = "PaaS";
    serviceReason =
      "PaaS is recommended because it provides a managed platform without requiring OS-level administration.";
  }

  let deploymentModel;
  let deploymentReason;

  // Deployment Model Recommendation
  if (workload.campusData === "Yes" && Number(workload.users) >= 500) {
    deploymentModel = "Hybrid Cloud";
    deploymentReason =
      "Hybrid Cloud is recommended to keep sensitive data on campus while allowing other workload components to use public cloud resources.";
  } else if (workload.campusData === "Yes") {
    deploymentModel = "Private Cloud";
    deploymentReason =
      "Private Cloud is recommended because data must remain on campus.";
  } else {
    deploymentModel = "Public Cloud";
    deploymentReason =
      "Public Cloud is suitable because there is no campus data restriction.";
  }

  return {
    serviceModel,
    serviceReason,
    deploymentModel,
    deploymentReason,
  };
}
