const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const logoutSchema = mongoose.Schema({
  // Define logout fields here
});

const modelName = "Logout";
const collectionName = "Logouts";

const Logout = mongoose.model(modelName, logoutSchema, collectionName);

module.exports = Logout;
