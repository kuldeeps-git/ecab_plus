const pathHandler = require("../../pathHandler");
const chalk = require("chalk");
const mongoose = require("mongoose");
const utils = require(pathHandler.utilsPath);

// utils.createIndex()

//importing credentials
const configPath = "./config.env";
require("dotenv").config({ path: configPath });

mongoose.set("strictQuery", false);

// process.on("uncaughtException", (err) => {
//   console.log("UNCAUGHT EXCEPTION, APP SHUTTING NOW!!");
//   console.log(err.message, err.name);
//   process.exit(1);
// });

const   dbName= "Ecab+"

//mongoose db connect
const datbaseConnection = mongoose
  .connect(process.env.connectionURL+dbName, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log(chalk.inverse.green`connected to Database`);
  })
  .then(utils.createTextIndex())
  .catch((error) => {
    console.log(error);
  });


module.exports = datbaseConnection;
