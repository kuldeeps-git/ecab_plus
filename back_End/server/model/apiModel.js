const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const apiSchema = mongoose.Schema({
  // Define API fields here
});

const modelName = "API";
const collectionName = "APIs";

const API = mongoose.model(modelName, apiSchema, collectionName);

module.exports = API;
