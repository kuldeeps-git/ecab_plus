const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const sessionSchema = mongoose.Schema({
  // Define session fields here
});

const modelName = "Session";
const collectionName = "Sessions";

const Session = mongoose.model(modelName, sessionSchema, collectionName);

module.exports = Session;
