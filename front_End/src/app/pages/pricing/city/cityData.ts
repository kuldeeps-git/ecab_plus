export interface CityData {
  countryName: string; //  ID of the associated Country model
  cityName: string;
  serviceArea: {
    type: string;
    coordinates: number[][][]; 
  };
}

