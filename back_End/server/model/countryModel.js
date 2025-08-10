const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const countrySchema = mongoose.Schema({
  countryFlag: {
    type: String,
    required: [true, 'Please Select Country Image'],
  },
  countryName: {
    type: String,
    required: [true, 'Country Name cannot be blank'],
  },
  countryCode: {
    type: String,
    required: [true, 'Country Code cannot be blank'],
  },
  countryCallingCode: {
    type: String,
    required: [true, 'Country Calling Code cannot be blank'],
  },
  countryCurrency: {
    type: String,
    required: [true, 'Country Currency cannot be blank'],
  },
  countryTimeZones: {
    type: String,
    required: [true, 'Country TimeZones cannot be blank'],
  }

}, {
  timestamps: true,
});

// Pre-save hook to perform additional validations or modifications
countrySchema.pre('validate', async function (next) {
  try {

    const existingCountry = await this.constructor.findOne({
      countryName: this.countryName
    });

    const errors = {};

    // Check for required errors
    if (!this.countryName) {
      errors.countryName = 'Country name cannot be blank';
    } else if (existingCountry) {
      errors.countryName = 'Country already exists'; // Check for unique country name
    }

    if (!this.countryCode) {
      errors.countryCode = 'Country code cannot be blank';
    }

    if (!this.countryCallingCode) {
      errors.countryCallingCode = 'Country Calling code cannot be blank';
    }

    if (!this.countryCurrency) {
      errors.countryCurrency = 'Country Currency cannot be blank';
    }

    if (!this.countryTimeZones) {
      errors.countryTimeZones = 'Country TimeZones cannot be blank';
    }

    if (!this.countryFlag) {
      errors.countryFlag = 'Please Select Country Image';
    }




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

const modelName = "Country";
const collectionName = "Country";
const schemaName = countrySchema;

const Country = mongoose.model(modelName, schemaName, collectionName);

module.exports = Country;