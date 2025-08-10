const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const vehicleTypeSchema = mongoose.Schema({
  vehicleImage: {
    type: String,
    required: [false, "Uploaded file must have a name"],
    trim: true,
  },

  vehicleType: {
    type: String,
    lowercase: true,
    required: [true, 'Vehicle Type cannot be blank'],
    trim: true,
    unique: true,
    validate(value) {
      if (!validator.isAlphanumeric(value)) {
        throw new Error(
          chalk.inverse.red("PLEASE ENTER VALID VEHICLE TYPE WITH ONLY ALPHABETs AND NUMBERS")
        );
      }
    },
  },
}, {
  timestamps: true,
});


// Pre-save hook 

vehicleTypeSchema.pre('validate', async function (next) {
  try {



    const existingVehicleType = await this.constructor.findOne({
      vehicleType: this.vehicleType
    });

    const errors = {};

    // Check for required errors

    if (!this.vehicleType) {
      errors.vehicleType = 'Vehicle Type cannot be blank';
    } else if (!validator.isAlphanumeric(this.vehicleType) || /^\d/.test(this.vehicleType)) {
      errors.vehicleType = 'Please enter Alphanumeric Vehicle Type that not starts with numbers';
    } else if (existingVehicleType) {
      errors.vehicleType = 'Vehicle Type already exists';
    }


    // if (!validator.isAlphanumeric(this.vehicleType)) {
    //   errors.vehicleType = 'Please enter a valid name with only alphabets';
    // }

    // if (!/^(?!^[0-9].*$).*/.test(this.vehicleType)) {
    //   errors.vehicleType = 'Please enter Alphanumeric Vehicle Type that not starts with numbers';
    // }



    if (Object.keys(errors).length > 0) {
      const error = new Error('Validation failed');
      error.errors = errors;
      return next(error);
    }

    next();
  } catch (error) {
    next(error);
  }
});

const modelName = "VehicleType";
const collectionName = "VehicleType";
const schemaName = vehicleTypeSchema;

const VehicleType = mongoose.model(modelName, schemaName, collectionName);

module.exports = VehicleType;