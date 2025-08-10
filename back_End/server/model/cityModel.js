const mongoose = require("mongoose");

const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");
const Country = require("./countryModel");

const citySchema = mongoose.Schema({
  countryName: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country',
    required: [true, 'Country Name cannot be blank'],
    immutable: true,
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
  cityName: {
    type: String,
    unique: true,
    lowercase: true,
    immutable: true,
    required: [true, 'City Name cannot be blank']
  },
  serviceArea: {
    type: {
      type: String,
      enum: ['Polygon'],
      required: [true, 'Service Area Type cannot be blank'],
    },
    coordinates: {
      type: [ //array of lines
        [ //array of points
          [Number] //array of lata and lng
        ]
      ],
      required: [true, 'Service Area Coordinates cannot be blank'],
      validate: {
        validator: function (value) {

          return Array.isArray(value) && value.length >= 1 && value[0].length >= 3; // array is not empty and has at least three points
        },
        message: 'Invalid Service Area Coordinates. A polygon should have at least three points.',
      },
    },

  },
}, {
  timestamps: true,
});


citySchema.index({
  serviceArea: '2dsphere'
});

// Pre-save hook to perform additional validations or modifications
citySchema.pre('validate', async function (next) {
  try {

    const existingCity = await this.constructor.findOne({
      cityName: this.cityName
    });

    // Check for overlaps with existing cities
    const overlappingServiceArea = await this.constructor.find({
      $and: [{
          serviceArea: { //check service area filed f all city
            $geoIntersects: { //any intersection 
              $geometry: { //of this type of geometry 
                type: 'Polygon',
                coordinates: this.serviceArea.coordinates,
              },
            },
          },
        },
        {
          _id: {
            $ne: this._id, // Exclude the current city 
          },
        },
      ],
    });


    const errors = {};

    // Check for required errors
    if (!this.countryName) {
      errors.countryName = 'Country name cannot be blank';
    }

    if (!this.isNew && this.isModified('countryName')) {
      errors.countryName = 'Country Name Name cannot be updated';
    }

    //  else if (!validator.isAlpha(this.countryName)) {
    //   errors.countryName = 'Please enter a valid Country Name with only alphabets';
    // }

    if (!this.isNew && this.isModified('cityName')) {
      errors.cityName = 'City Name cannot be updated';
    }


    if ((this.isNew && this.isModified('cityName'))) {
      if (!this.cityName) {
        errors.cityName = 'City name cannot be blank';
      } else if (existingCity) {
        errors.cityName = 'City Name already exists';
      }
    }

    if (!(this.serviceArea.coordinates.length >= 1 && this.serviceArea.coordinates[0].length >= 3)) {
      errors.serviceArea = 'Invalid Service Area Coordinates. A polygon should have at least three points.'
    } else if (overlappingServiceArea.length > 0) {
      errors.serviceArea = "Zone Overlapping with existing on please drw new one"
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
const modelName = "City";
const collectionName = "City";
const schemaName = citySchema;
const City = mongoose.model(modelName, schemaName, collectionName);

module.exports = City;