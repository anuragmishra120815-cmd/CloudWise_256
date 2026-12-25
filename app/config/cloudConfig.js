const cloudConfig = {
  targetUtilisation: 0.7,
  minimumInstances: 1,
  scaleUpDelay: 1,

  monthHours: 720,
  monthDays: 30,

  iaas: {
    small: { price: 4, capacity: 100 },
    medium: { price: 8, capacity: 200 },
    large: { price: 16, capacity: 400 },
    reservedDiscount: 0.4,
  },

  paas: {
    price: 6,
    capacity: 150,
  },

  saas: {
    pricePerUser: 150,
  },

  onPremise: {
    serverCost: 240000,
    usefulLifeMonths: 36,
    monthlyMaintenance: 3000,
    capacity: 400,
  },

  storage: 2,
  dataTransfer: 5,
};

export default cloudConfig;

