const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const historySchema = mongoose.Schema({
  // Define history fields here
});

const modelName = "History";
const collectionName = "Histories";

const History = mongoose.model(modelName, historySchema, collectionName);

module.exports = History;
