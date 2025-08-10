const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const assignSchema = new mongoose.Schema({
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: true
  },
  serviceType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VehicleType',
    required: true
  }
  // Other fields related to the assignment
});
const modelName = "Assign";
const collectionName = "Assigns";
const schemaName = 'assignSchema'

const Assign = mongoose.model(modelName, schemaName, collectionName);

module.exports = Assign;