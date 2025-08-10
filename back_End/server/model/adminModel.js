const bcrypt = require('bcrypt');
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");
const mongoose = require("mongoose");

const adminSchema = mongoose.Schema({
  adminEmail: String,
  adminPassword: String
});

const modelName = "Admin";
const collectionName = "Admin";
const schemaName = adminSchema



const Admin = mongoose.model(modelName, schemaName, collectionName);


adminSchema.pre('save', async function (next) {

  const admin = this;

  existingUserEmail = await this.constructor.findOne({
    adminEmail: this.adminEmail
  });

  const errors = {}

  if (existingAdmin) {
    errors.userEmail = 'Admin already exists';
  }

  if (!admin.isModified('adminPassword')) return next();

  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(admin.adminPassword, saltRounds);
  admin.adminPassword = hashedPassword;


  if (Object.keys(errors).length > 0) {
    const error = new Error('Validation failed');
    error.errors = errors;
    return next(error);
  }
  next();
});

module.exports = Admin;