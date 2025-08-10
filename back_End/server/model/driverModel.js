const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");
const {
  checkValidMongooseId
} = require("../utils/utils");

const driverSchema = mongoose.Schema({
  driverProfile: {
    type: String,
    required: [false, "Uploaded file must have a name"],
    trim: true,
  },

  driverName: {
    type: String,
    required: [true, 'Name cannot be blank'],
    trim: true,
    validate(value) {
      if (!validator.isAlpha(value)) {
        throw new Error(
          chalk.inverse.red("PLEASE ENTER VALID NAME WITH ONLY ALPHABETS")
        );
      }
    },
  },

  driverEmail: {
    type: String,
    required: [true, 'Email cannot be blank'],
    trim: true,
    lowercase: true,
    unique: true,
    validate(value) {
      // console.log(typeof(value));
      if (!validator.isEmail(value)) {
        throw new Error(chalk.inverse.red("PLEASE ENTER VALID EMAIL"));
      }
    },
  },

  driverCountry: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country', // Reference the model name for the Country collection
    required: [true, 'Country cannot be blank'],
    validate: {
      validator: function (value) {
        return mongoose.Types.ObjectId.isValid(value);
      },
      message: () => chalk.inverse.red("PLEASE ENTER A VALID COUNTRY ID"),
    },
  },


  driverCountryCallingCode: {
    type: String,
    required: [true, 'Country calling code is required'],
    trim: true,
    validate(value) {
      if (!validator.isNumeric(value, {
          no_symbols: true
        })) {
        throw new Error(chalk.inverse.red("PLEASE ENTER DIGITS"));
      }
    },
  },

  driverPhone: {
    type: String,
    required: [true, 'Phone cannot be blank'],
    validate(value) {
      if (!validator.isNumeric(value, {
          no_symbols: true
        })) {
        throw new Error(chalk.inverse.red("PLEASE ENTER DIGITS"));
      } else if (value < 1000000000 || value > 9999999999) {
        throw new Error(
          chalk.inverse.red("PLEASE ENTER 10 DIGIT PHONE NUMBER")
        );
      }
    },
  },

  driverStatus: {
    type: String,
    enum: ['Approved', 'Declined'],
    default: 'Approved',
    required: [false, 'Status cannot be blank'],
    trim: true,
    validate(value) {

    }
  },
  driverCity: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'City',
    required: [true, 'City cannot be blank'],
    validate: {
      validator: function (value) {
        return mongoose.Types.ObjectId.isValid(value);
      },
      message: () => chalk.inverse.red("PLEASE ENTER A VALID CITY ID"),
    },
  },
  assignedServiceType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VehicleType',
    default: null,
  }
}, {
  timestamps: true,
});


// create a compound index 
driverSchema.index({
  driverCountryCallingCode: 1,
  driverPhone: 1
}, {
  unique: true
});

// Pre-save hook to perform additional validations or modifications
driverSchema.pre('validate', async function (next) {
  try {

    const isNewDocument = this.isNew;
    let existingDriverEmail, existingDriverCountryCallingCodeAndPhone;

    if (isNewDocument || this.isModified('driverEmail')) {
      // Check for email uniqueness only when adding a new email or modifying the email
      existingDriverEmail = await this.constructor.findOne({
        driverEmail: this.driverEmail
      });
    }

    if (isNewDocument || this.isModified('driverPhone') || this.isModified('driverCountryCallingCode')) {
      existingDriverCountryCallingCodeAndPhone = await this.constructor.findOne({
        driverCountryCallingCode: this.driverCountryCallingCode,
        driverPhone: this.driverPhone
      });
    }


    const errors = {};

    // Check for required errors


    //name validations  
    if (!this.driverName) {
      errors.driverName = 'Name cannot be blank';
    } else if (!validator.isAlpha(this.driverName)) {
      errors.driverName = 'Please enter a valid name with only alphabets';
    }

    //email validations

    if (!this.driverEmail) {
      errors.driverEmail = 'Email cannot be blank';
    } else if (!validator.isEmail(this.driverEmail)) {
      errors.driverEmail = 'Please enter a valid email';
    } else if (existingDriverEmail) {
      errors.driverEmail = 'Email already exists';
    }

    //phone validations

    if (!this.driverPhone) {
      errors.driverPhone = 'Phone number cannot be blank';
    } else if (!validator.isNumeric(this.driverPhone, {
        no_symbols: true
      })) {
      errors.driverPhone = 'Please enter a valid phone number With Numbers';
    } else if (this.driverPhone.length !== 10) {
      errors.driverPhone = 'Please enter a 10-digit phone number';
    } else if (existingDriverCountryCallingCodeAndPhone) {
      errors.driverPhone = 'Phone number and country code combination already exists';
    }

    //country  validations
    if (!this.driverCountry) {
      errors.driverCountry = 'Please Enter Country';
    } else if (!checkValidMongooseId(this.driverCountry)) {
      errors.driverCountry = 'Please Select a valid Country';
    }

    //country code validations 
    if (!this.driverCountryCallingCode) {
      errors.driverCountryCallingCode = 'Please Enter Country Code';
    } else if (!validator.isNumeric(this.driverCountryCallingCode, {
        no_symbols: true
      })) {
      errors.driverCountryCallingCode = 'Please enter a valid Country Code With Numbers';
    }

    //check error object for errors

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


const modelName = "Driver";
const collectionName = "Driver";
const schemaName = driverSchema;


const Driver = mongoose.model(modelName, schemaName, collectionName);

module.exports = Driver;