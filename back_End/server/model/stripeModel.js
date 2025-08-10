const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const stripeSchema = mongoose.Schema({
  // Define Stripe fields here
});

const modelName = "Stripe";
const collectionName = "Stripes";

const Stripe = mongoose.model(modelName, stripeSchema, collectionName);

module.exports = Stripe;
