export interface VehiclePricingData {
    countryId: string;
    cityId: string;
    vehicleTypeId: string;
    minFare: number;
    basePrice: number;
    basePriceDistance: number;
    unitDistancePrice: number;
    unitTimePrice: number;
    maxSpace: number;
    driverProfitPercentage: number;
    pricingType?: 'time' | 'distance' | 'min' | 'driverProfit'| null; // Assuming
}
