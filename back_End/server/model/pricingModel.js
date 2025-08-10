const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const pricingSchema = mongoose.Schema({
  // Define pricing fields here
});

const modelName = "Pricing";
const collectionName = "Pricings";

const Pricing = mongoose.model(modelName, pricingSchema, collectionName);

module.exports = Pricing;
