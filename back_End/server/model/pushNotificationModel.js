const mongoose = require("mongoose");
const passwordValidator = require("password-validator");
const validator = require("validator");
const chalk = require("chalk");

const pushNotificationSchema = mongoose.Schema({
  // Define push notification fields here
});

const modelName = "PushNotification";
const collectionName = "PushNotifications";

const PushNotification = mongoose.model(modelName, pushNotificationSchema, collectionName);

module.exports = PushNotification;
