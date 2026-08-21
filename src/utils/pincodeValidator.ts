export interface PincodeDeliveryInfo {
  isServiceable: boolean;
  city?: string;
  state?: string;
  standardDays?: string;
  expressAvailable: boolean;
  expressDays?: string;
  codAvailable: boolean;
  message: string;
}

// Regional hub simulation
const metroPrefixes: Record<string, { city: string; state: string; days: string; expressDays: string }> = {
  '11': { city: 'New Delhi', state: 'Delhi', days: '2-3 Days', expressDays: 'Next Day' },
  '12': { city: 'Gurugram/Faridabad', state: 'Haryana', days: '2-3 Days', expressDays: 'Next Day' },
  '20': { city: 'Noida/Ghaziabad', state: 'Uttar Pradesh', days: '2-3 Days', expressDays: 'Next Day' },
  '40': { city: 'Mumbai', state: 'Maharashtra', days: '2-3 Days', expressDays: 'Next Day' },
  '41': { city: 'Pune', state: 'Maharashtra', days: '2-3 Days', expressDays: 'Next Day' },
  '56': { city: 'Bengaluru', state: 'Karnataka', days: '1-2 Days', expressDays: 'Same Day / Next Day' },
  '50': { city: 'Hyderabad', state: 'Telangana', days: '2-3 Days', expressDays: 'Next Day' },
  '60': { city: 'Chennai', state: 'Tamil Nadu', days: '2-3 Days', expressDays: 'Next Day' },
  '70': { city: 'Kolkata', state: 'West Bengal', days: '3-4 Days', expressDays: '2 Days' },
  '38': { city: 'Ahmedabad', state: 'Gujarat', days: '2-3 Days', expressDays: 'Next Day' },
  '30': { city: 'Jaipur', state: 'Rajasthan', days: '3-4 Days', expressDays: '2 Days' },
  '68': { city: 'Kochi', state: 'Kerala', days: '2-3 Days', expressDays: 'Next Day' },
  '64': { city: 'Coimbatore', state: 'Tamil Nadu', days: '2-3 Days', expressDays: 'Next Day' },
};

export const checkPincodeDelivery = (pincode: string): PincodeDeliveryInfo => {
  const cleanPin = pincode.trim();
  if (!/^\d{6}$/.test(cleanPin)) {
    return {
      isServiceable: false,
      expressAvailable: false,
      codAvailable: false,
      message: 'Please enter a valid 6-digit Indian pincode.',
    };
  }

  const prefix = cleanPin.substring(0, 2);
  const metroData = metroPrefixes[prefix];

  if (metroData) {
    return {
      isServiceable: true,
      city: metroData.city,
      state: metroData.state,
      standardDays: metroData.days,
      expressAvailable: true,
      expressDays: metroData.expressDays,
      codAvailable: true,
      message: `Delivery available to ${metroData.city}, ${metroData.state}.`,
    };
  }

  // All other valid 6 digit pincodes
  return {
    isServiceable: true,
    city: 'All India Delivery',
    state: 'India',
    standardDays: '3-5 Business Days',
    expressAvailable: false,
    codAvailable: true,
    message: 'Standard delivery available across India.',
  };
};
