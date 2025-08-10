const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");





const userSchema = mongoose.Schema({
    userProfile: {
      type: String,
      required: [false, "Uploaded file must have a name"],
      trim: true,
    },

    userName: {
      type: String,
      lowercase: true,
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

    userEmail: {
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

    userCountry: {
      type: String,
      required: [true, 'Country cannot be blank'],
      lowercase: true,
      trim: true,
      validate(value) {
        if (!validator.isAlpha(value)) {
          throw new Error(
            chalk.inverse.red("PLEASE ENTER VALID Country WITH ONLY ALPHABETS")
          );
        }
      },
    },


    userCountryCallingCode: {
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

    userPhone: {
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


  },

  {
    timestamps: true,
  }
);

// create a compound index 
userSchema.index({
  userCountryCallingCode: 1,
  userPhone: 1
}, {
  unique: true
});



// Pre-save hook to perform additional validations or modifications
userSchema.pre('validate', async function (next) {
  try {

    const isNewDocument = this.isNew;
    let existingUserEmail, existinguserCountryCallingCodeAndPhone;
    if (isNewDocument || this.isModified('userEmail')) {
      // Check for email uniqueness only when adding a new email or modifying the email
      existingUserEmail = await this.constructor.findOne({
        userEmail: this.userEmail
      });
    }
    if (isNewDocument || this.isModified('userPhone') || this.isModified('userCountryCallingCode')) {
      existinguserCountryCallingCodeAndPhone = await this.constructor.findOne({
        userCountryCallingCode: this.userCountryCallingCode,
        userPhone: this.userPhone
      });
    }



    const errors = {};

    // Check for required errors

    // if (!this.userProfile) {
    //   errors.userProfile = 'Please Select Profile Picture';
    // }

    //name validations  
    if (!this.userName) {
      errors.userName = 'Name cannot be blank';
    } else if (!validator.isAlpha(this.userName)) {
      errors.userName = 'Please enter a valid name with only alphabets';
    }

    //email validations

    if (!this.userEmail) {
      errors.userEmail = 'Email cannot be blank';
    } else if (!validator.isEmail(this.userEmail)) {
      errors.userEmail = 'Please enter a valid email';
    } else if (existingUserEmail) {
      errors.userEmail = 'Email already exists';
    }

    //phone validations

    if (!this.userPhone) {
      errors.userPhone = 'Phone number cannot be blank';
    } else if (!validator.isNumeric(this.userPhone, {
        no_symbols: true
      })) {
      errors.userPhone = 'Please enter a valid phone number With Numbers';
    } else if (this.userPhone.length !== 10) {
      errors.userPhone = 'Please enter a 10-digit phone number';
    } else if (existinguserCountryCallingCodeAndPhone) {
      errors.userPhone = 'Phone number and country code combination already exists';
    }

    //country  validations
    if (!this.userCountry) {
      errors.userCountry = 'Please Enter Country';
    } else if (!validator.isAlpha(this.userCountry)) {
      errors.userCountry = 'Please enter a valid name with only alphabets';
    }

    //country code validations 
    if (!this.userCountryCallingCode) {
      errors.userCountryCallingCode = 'Please Enter Country Code';
    } else if (!validator.isNumeric(this.userCountryCallingCode, {
        no_symbols: true
      })) {
      errors.userCountryCallingCode = 'Please enter a valid Country Code With Numbers';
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



//creating model
const modelName = "User";
const collectionName = 'User';
const schemaName = userSchema;

const User = mongoose.model(modelName, schemaName, collectionName);



module.exports = User;

// const customPwdCheck= function customPwdCheck(value) {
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