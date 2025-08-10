//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of user we created


//importing controllers that we created
const controller = require(pathHandler.loginControllerPath);

//creating router
const express = require("express");
const route = new express.Router();



/**
 *  @description Root Route
 *  @method GET /
 */


// route.get('/', services.homeRoutes);



// API

route.post('/login', controller.login);

module.exports = route;