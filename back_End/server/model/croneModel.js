const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const croneSchema = mongoose.Schema({
  // Define crone fields here
});

const modelName = "Crone";
const collectionName = "Crones";

const Crone = mongoose.model(modelName, croneSchema, collectionName);

module.exports = Crone;
