const pathHandler = require("../../pathHandler");

//importing controllers that we created
const controller = require(pathHandler.loginControllerPath);

//creating router
const express = require("express");
const route = new express.Router();



/**
 *  @description Root Route
 *  @method GET /
 */

// API

route.get('/check-auth', controller.checkAuth);


module.exports = route;