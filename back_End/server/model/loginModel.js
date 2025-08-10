const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const loginSchema = mongoose.Schema({
  // Define login fields here
});

const modelName = "Login";
const collectionName = "Logins";

const Login = mongoose.model(modelName, loginSchema, collectionName);

module.exports = Login;
