const modeldebugger = require('debug')('model:vehicelPricingModel');
const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");
const City = require("./cityModel");
const Country = require("./countryModel");
const VehicleType = require("./vehicleTypeModel");
// Define the isPositiveNumber function
const isPositiveNumber = (value) => {
  return value > 0;
};

const pricingSchema = mongoose.Schema({
  countryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country',
    // immutable: true,
    required: [true, 'Name cannot be blank'],
    validate: {
      validator: async function (value) {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          return false;
        }
        const country = await Country.findById(value);
        return country !== null;
      },
      message: 'Please select a valid Country Name',
    },
  },
  cityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'City',
    // immutable: true,
    required: [true, 'city cannot be blank'],
    validate: {
      validator: async function (value) {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          return false;
        }
        const city = await City.findById(value);
        return city !== null;
      },
      message: 'Please select a valid city Name',
    },
  },
  vehicleTypeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VehicleType',
    // immutable: true,
    required: [true, 'vehicleType cannot be blank'],
    validate: {
      validator: async function (value) {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          return false;
        }
        const vehicleType = await VehicleType.findById(value);
        return vehicleType !== null;
      },
      message: 'Please select a valid vehicleType ',
    },
  },
  basePriceDistance: {
    type: Number,
    required: [true, 'basePriceDistance cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'basePriceDistance must be a positive number',
    },
  },
  basePrice: {
    type: Number,
    required: [true, 'basePrice cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'basePrice must be a positive number',
    },
  },
  minFare: {
    type: Number,
    required: [true, 'minFare cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'minFare must be a positive number',
    },
  },
  unitDistancePrice: {
    type: Number,
    required: [true, 'unitDistancePrice cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'unitDistancePrice must be a positive number',
    },
  },
  unitTimePrice: {
    type: Number,
    required: [true, 'unitTimePrice cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'unitTimePrice must be a positive number',
    },
  },
  maxSpace: {
    type: Number,
    required: [true, 'maxSpace cannot be blank'],
    validate: {
      validator: isPositiveNumber,
      message: 'maxSpace must be a positive number',
    },
  },
  driverProfitPercentage: {
    type: Number,
    required: [true, 'driverProfitPercentage cannot be blank'],
    validate: {
      validator: (value) => isPositiveNumber(value) && value <= 100,
      message: 'driverProfitPercentage must be a positive number and less than or equal to 100',
    },
  },
  pricingType: {
    type: String,
    enum: ['time', 'distance', 'min', 'driverProfit'],
    required: false, // Set it to false to allow 'pricingType' to be optional
    validate: {
      validator: function (value) {
        return !!value || this.basePriceDistance || this.basePrice || this.unitDistancePrice || this.unitTimePrice || this.driverProfitPercentage;
      },
      message: 'At least one of the pricingType, basePriceDistance, basePrice, unitDistancePrice, unitTimePrice, or driverProfitPercentage must be provided.',
    },
  },

}, {
  timestamps: true,
});

// create a compound index 
pricingSchema.index({
  countryId: 1,
  cityId: 1,
  vehicleTypeId: 1
}, {
  unique: true
});

// Pre-save hook to perform additional validations or modifications
pricingSchema.pre('validate', async function (next) {

  try {


    const isNewDocument = this.isNew;
    let existingCountryCityAndVehicle;



    if (isNewDocument || this.isModified('countryId') || this.isModified('cityId') || this.isModified('vehicleTypeId')) {
      existingCountryCityAndVehicle = await this.constructor.findOne({
        countryId: this.countryId,
        cityId: this.cityId,
        vehicleTypeId: this.vehicleTypeId
      });
    }






    let errors = {};
    const country = await Country.findById(this.countryId);
    const city = await City.findById(this.cityId);
    const vehicleType = await VehicleType.findById(this.vehicleTypeId);
    modeldebugger("country", country);
    modeldebugger(city);
    modeldebugger(vehicleType);

    /**
     * @Validate countryId
     */

    if (!this.countryId) {
      errors.countryId = 'Country cannot be blank';
    } else if (!country) {
      errors.countryId = 'Please select a valid Country';
    } 
    else if (!this.isNew && this.isModified('countryId')) {
      errors.countryId = 'country Name cannot be updated';
    }

    
    /**
     * @Validate cityId
     */


    if (!this.cityId) {
      errors.cityId = 'City cannot be blank';
    } else if (!city) {
      errors.cityId = 'Please select a valid City';
    } else if (!this.isNew && this.isModified('cityId')) {
      errors.cityId = 'city Name cannot be updated';
    }

    /**
     * @Validate vehicleId
     */

    if (!this.vehicleTypeId) {
      errors.vehicleTypeId = 'VehicleType cannot be blank';
    } else if (!vehicleType) {
      errors.vehicleTypeId = 'Please select a valid VehicleType';
    } else if (!this.isNew && this.isModified('vehicleTypeId')) {
      errors.vehicleTypeId = 'city Name cannot be updated';
    }

    if (existingCountryCityAndVehicle) {
      errors.vehicleType = 'The COMIBANATION OF COUNTRY-CITY-VEHICLE ALREADY EXIST';
    }

    // Validate basePriceDistance
    if (!this.basePriceDistance) {
      errors.basePriceDistance = 'basePriceDistance cannot be blank';
    } else if (this.basePriceDistance < 0) {
      errors.basePriceDistance = 'Please enter a valid positive basePriceDistance';
    }

    // Validate basePrice
    if (!this.basePrice) {
      errors.basePrice = 'basePrice cannot be blank';
    } else if (this.basePrice < 0) {
      errors.basePrice = 'Please enter a valid positive basePrice';
    }


    // Validate basePrice
    if (!this.minFare) {
      errors.minFare = 'minFare cannot be blank';
    } else if (this.minFare < 0) {
      errors.minFare = 'Please enter a valid positive minFare';
    }

    // Validate unitDistancePrice
    if (!this.unitDistancePrice) {
      errors.unitDistancePrice = 'unitDistancePrice cannot be blank';
    } else if (this.unitDistancePrice < 0) {
      errors.unitDistancePrice = 'Please enter a valid positive unitDistancePrice';
    }

    // Validate unitTimePrice
    if (!this.unitTimePrice) {
      errors.unitTimePrice = 'unitTimePrice cannot be blank';
    } else if (this.unitTimePrice < 0) {
      errors.unitTimePrice = 'Please enter a valid positive unitTimePrice';
    }

    // Validate maxSpace
    if (!this.maxSpace) {
      errors.maxSpace = 'maxSpace cannot be blank';
    } else if (this.maxSpace < 0) {
      errors.maxSpace = 'Please enter a valid positive maxSpace';
    }

    // Validate driverProfitPercentage
    if (!this.driverProfitPercentage) {
      errors.driverProfitPercentage = 'driverProfitPercentage cannot be blank';
    } else if (this.driverProfitPercentage < 0 || this.driverProfitPercentage > 100) {
      errors.driverProfitPercentage = 'Please enter a valid driverProfitPercentage between 0 and 100';
    }


    //validate pricing type 
    if (this.pricingType && !['time', 'distance', 'min', 'driverProfit'].includes(this.pricingType)) {
      errors.pricingType = 'pricingType', 'Invalid pricingType. Allowed values are "time", "distance", "min", or "driverProfit"';
    }


    //check error object for errors

    if (Object.keys(errors).length > 0) {
      const error = new Error('Validation failed');
      error.errors = errors;
      return next(error);
    }
    modeldebugger("hi from validation", errors)

    next();
  } catch (error) {
    console.log(error, "dsdsdsd");
    next(error);
  }
});


const modelName = "VehiclePricing";
const collectionName = "VehiclePricing";
const schemaName = pricingSchema

const VehiclePricing = mongoose.model(modelName, schemaName, collectionName);

module.exports = VehiclePricing;