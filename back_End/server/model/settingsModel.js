const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const settingsSchema = mongoose.Schema({
  // Define settings fields here
});

const modelName = "Settings";
const collectionName = "Settings";

const Settings = mongoose.model(modelName, settingsSchema, collectionName);

module.exports = Settings;
