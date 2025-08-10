"use strict";

var mongoose = require("mongoose");

var passwordValidator = require("password-validator");

var validator = require("validator");

var chalk = require("chalk"); // const objectId = new mongodb.ObjectID;
// Schema for USERS
// Add profilePictureURL as a string type in schema.
// profilePictureURL: { type: String }
// Save Profile Picture to User's Profile picture or any folder with current date or user's _id or any unique Value to make it unique. For Ex. if you save your image into public/user/profile_picture
// profilePictureURL = 'public/user/profile_picture/'+user._id
// Retrieve that profilePictureURL and access them using
// baseURL + profilePictureURL


var userSchema = mongoose.Schema({
  userProfile: {
    type: String,
    required: [false, "Uploaded file must have a name"],
    trim: true
  },
  userName: {
    type: String,
    required: [true, 'Name cannot be blank'],
    trim: true,
    validate: function validate(value) {
      if (!validator.isAlpha(value)) {
        throw new Error(chalk.inverse.red("PLEASE ENTER VALID NAME WITH ONLY ALPHABETS"));
      }
    }
  },
  userEmail: {
    type: String,
    required: [true, 'Email cannot be blank'],
    trim: true,
    lowercase: true,
    unique: true,
    validate: function validate(value) {
      // console.log(typeof(value));
      if (!validator.isEmail(value)) {
        throw new Error(chalk.inverse.red("PLEASE ENTER VALID EMAIL"));
      }
    }
  },
  userCountry: {
    type: String,
    required: [true, 'Country cannot be blank'],
    trim: true
  },
  userCountryCode: {
    type: String,
    required: [true, 'Country Code cannot be blank'],
    trim: true
  },
  userPhone: {
    type: String,
    required: [true, 'Phone cannot be blank'],
    validate: function validate(value) {
      if (!validator.isNumeric(value, {
        no_symbols: true
      })) {
        throw new Error(chalk.inverse.red("PLEASE ENTER DIGITS"));
      } else if (value < 1000000000 || value > 9999999999) {
        throw new Error(chalk.inverse.red("PLEASE ENTER 10 DIGIT PHONE NUMBER"));
      }
    }
  }
}, {
  timestamps: true
}); // create a compound index 

userSchema.index({
  userCountryCode: 1,
  userPhone: 1
}, {
  unique: true
}); // Pre-save hook to perform additional validations or modifications

userSchema.pre('validate', function _callee(next) {
  var existingUserEmail, existingUserCountryCodeAndPhone, errors, error;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(this.constructor.findOne({
            userEmail: this.userEmail
          }));

        case 3:
          existingUserEmail = _context.sent;
          _context.next = 6;
          return regeneratorRuntime.awrap(this.constructor.findOne({
            userCountryCode: this.userCountryCode,
            userPhone: this.userPhone
          }));

        case 6:
          existingUserCountryCodeAndPhone = _context.sent;
          errors = {}; // Check for required errors

          if (!this.userName) {
            errors.userName = 'Name cannot be blank';
          }

          if (!this.userEmail) {
            errors.userEmail = 'Email cannot be blank';
          }

          if (!this.userPhone) {
            errors.userPhone = 'Phone number cannot be blank';
          }

          if (existingUserEmail) {
            errors.userEmail = 'Email already exists';
          } // if (existingUserCountryCodeAndPhone) {
          //   errors.userPhone = 'Phone number and country code combination already exists';
          // }
          // if (existingUserPhone) {
          //   errors.userPhone = 'Phone number already exists';
          // }


          if (existingUserCountryCodeAndPhone) {
            errors.userPhone = 'Phone number and country code combination already exists';
          }

          if (!(Object.keys(errors).length > 0)) {
            _context.next = 17;
            break;
          }

          error = new Error('Validation failed');
          error.errors = errors;
          return _context.abrupt("return", next(error));

        case 17:
          next();
          _context.next = 23;
          break;

        case 20:
          _context.prev = 20;
          _context.t0 = _context["catch"](0);
          next(_context.t0);

        case 23:
        case "end":
          return _context.stop();
      }
    }
  }, null, this, [[0, 20]]);
}); //creating model

var User = mongoose.model("User", userSchema);
module.exports = User; // const customPwdCheck= function customPwdCheck(value) {
//   var schema = new passwordValidator()
//   if (schema.min(value)==3) {
//     throw new Error('Password too small')
//   }
// .min(3, )
// .usingPlugin(validator.isEmail, 'Password should be an email');
// schema.validate('not-an-email', { details: true })
// }
// [{ validation: 'usingPlugin', arguments: [Function: isEmail], message: 'Password should be an email' }]
// import * as Yup from "yup";
// const validation = Yup.object().shape({
//     email: Yup.string().required().email(),
//     name: Yup.string().required(),
//     phone: Yup.string().required(),
//     password: Yup.string().required(),
//     confirm_password: Yup.string().label('confirm password').required().oneOf([Yup.ref('password'), null], 'Passwords must match'),
//   })
// const fileSchema = new mongoose.Schema({
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
//   name: {
//     type: String,
//     required: [true, "Uploaded file must have a name"],
//   },
// });
// // Creating a Model from that Schema
// const File = mongoose.model("File", fileSchema);
// // Exporting the Model to use it in app.js File.
// module.exports = File;