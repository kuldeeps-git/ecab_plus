const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const emailSchema = mongoose.Schema({
  // Define email fields here
});

const modelName = "Email";
const collectionName = "Emails";

const Email = mongoose.model(modelName, emailSchema, collectionName);

module.exports = Email;
