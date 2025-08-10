const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const smsSchema = mongoose.Schema({
  // Define SMS fields here
});

const modelName = "SMS";
const collectionName = "SMSs";

const SMS = mongoose.model(modelName, smsSchema, collectionName);

module.exports = SMS;
