const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const runningRequestSchema = mongoose.Schema({
  // Define running request fields here
});

const modelName = "RunningRequest";
const collectionName = "RunningRequests";

const RunningRequest = mongoose.model(modelName, runningRequestSchema, collectionName);

module.exports = RunningRequest;
