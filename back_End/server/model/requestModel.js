const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const requestSchema = mongoose.Schema({
  // Define request fields here
});

const modelName = "Request";
const collectionName = "Requests";

const Request = mongoose.model(modelName, requestSchema, collectionName);

module.exports = Request;
