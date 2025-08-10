const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const rideSchema = mongoose.Schema({
  // Define ride fields here
});

const modelName = "Ride";
const collectionName = "Rides";

const Ride = mongoose.model(modelName, rideSchema, collectionName);

module.exports = Ride;
