export const landlord = {
  name: 'Landlord',
  estate: 'Sunshine Estate',
  unitCount: 8,
};

export const solar = {
  currentOutputKw: 5.2,
  peakCapacityKw: 8,
  todayGenerationKwh: 32.4,
  generatingSince: '6:12 AM',
  capacityPercent: 65,
  status: 'generating',
};

export const battery = {
  percent: 74,
  status: 'charging', // 'charging' | 'discharging' | 'full'
  backupHours: 6,
  surplusKw: 1.4,
};

export const distribution = {
  totalLoadKw: 3.8,
  totalCapacityKw: 5.2,
  headroomKw: 1.4,
  loadPercent: 73,
  activeCount: 6,
  disconnectedCount: 2,
  lowBalanceCount: 2,
};

export const units = [
  { id: '1a', apt: 'Apt 1A', block: 'A', tenant: 'Adebayo Okonkwo', status: 'active', balanceKwh: 200, drawKw: 1.2, isLandlord: true },
  { id: '2a', apt: 'Apt 2A', block: 'A', tenant: 'Folake Adeyemi', status: 'active', balanceKwh: 28.4, drawKw: 0.8 },
  { id: '3a', apt: 'Apt 3A', block: 'A', tenant: 'Chidi Nwosu', status: 'off', balanceKwh: 0, drawKw: 0 },
  { id: '4a', apt: 'Apt 4A', block: 'A', tenant: 'Amara Eze', status: 'active', balanceKwh: 15.7, drawKw: 0.6 },
  { id: '1b', apt: 'Apt 1B', block: 'B', tenant: 'Tunde Bakare', status: 'active', balanceKwh: 8.9, drawKw: 1.1 },
  { id: '2b', apt: 'Apt 2B', block: 'B', tenant: 'Ngozi Okafor', status: 'active', balanceKwh: 42.1, drawKw: 0.3 },
  { id: '3b', apt: 'Apt 3B', block: 'B', tenant: 'Emeka Udoh', status: 'low', balanceKwh: 1.8, drawKw: 1.4 },
  { id: '4b', apt: 'Apt 4B', block: 'B', tenant: 'Yetunde Balogun', status: 'depleted', balanceKwh: 0, drawKw: 0 },
];

export const alerts = [
  { apt: 'Apt 3A', tenant: 'Chidi Nwosu', type: 'disconnected', detail: 'Disconnected · 0 kWh balance' },
  { apt: 'Apt 4B', tenant: 'Yetunde Balogun', type: 'low', detail: 'No credit · 0 kWh balance' },
  { apt: 'Apt 3B', tenant: 'Emeka Udoh', type: 'low', detail: 'Low balance · 1.8 kWh remaining' },
];

export const revenue = {
  thisMonth: 87400,
  monthLabel: 'June 2026',
  changePercent: 12,
  weekly: [
    { label: 'W1', value: 18000, height: 55 },
    { label: 'W2', value: 22000, height: 68 },
    { label: 'W3', value: 25000, height: 78 },
    { label: 'W4', value: 22000, height: 68, active: true },
  ],
  breakdown: {
    '7D': {
      title: 'Daily breakdown',
      data: [
        { label: 'Mon', value: 11000 },
        { label: 'Tue', value: 8000 },
        { label: 'Wed', value: 10000 },
        { label: 'Thu', value: 12000 },
        { label: 'Fri', value: 14000 },
        { label: 'Sat', value: 18000 },
        { label: 'Sun', value: 14400, active: true },
      ],
    },
    '30D': {
      title: 'Weekly breakdown',
      data: [
        { label: 'W1', value: 18000 },
        { label: 'W2', value: 22000 },
        { label: 'W3', value: 25000 },
        { label: 'W4', value: 22000, active: true },
      ],
    },
    '3M': {
      title: 'Monthly breakdown',
      data: [
        { label: 'Apr', value: 72000 },
        { label: 'May', value: 78000 },
        { label: 'Jun', value: 87400, active: true },
      ],
    },
    '6M': {
      title: 'Monthly breakdown',
      data: [
        { label: 'Jan', value: 58000 },
        { label: 'Feb', value: 54000 },
        { label: 'Mar', value: 64000 },
        { label: 'Apr', value: 72000 },
        { label: 'May', value: 78000 },
        { label: 'Jun', value: 87400, active: true },
      ],
    },
  },
};

export const recentPayments = [
  { tenant: 'Folake Adeyemi', apt: 'Apt 2A', time: 'Today, 2:34 PM', amount: 2000 },
  { tenant: 'Tunde Bakare', apt: 'Apt 1B', time: 'Today, 11:08 AM', amount: 1000 },
  { tenant: 'Ngozi Okafor', apt: 'Apt 2B', time: 'Yesterday, 6:15 PM', amount: 5000 },
  { tenant: 'Amara Eze', apt: 'Apt 4A', time: 'Yesterday, 9:42 AM', amount: 1000 },
];

export const unitUsageData = [
  { day: 'M', kwh: 5.8 },
  { day: 'T', kwh: 4.2 },
  { day: 'W', kwh: 6.1 },
  { day: 'T', kwh: 5.5 },
  { day: 'F', kwh: 7.2 },
  { day: 'S', kwh: 8.1 },
  { day: 'S', kwh: 5.4, active: true },
];
