//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of user we created
const Country = require(pathHandler.countryModelPath);

//importing controllers that we created
const controller = require(pathHandler.countryControllerPath);

//creating router
const express = require("express");


const route = new express.Router();


//miidleware routes
const fileSaverMiddleware = require(pathHandler.fileSaverMiddlewarePath);




/**
 *  @description Root Route
 *  @method GET /
 */
// API

route.post('/api/pricing/country', controller.create);
route.get('/api/pricing/country', controller.find);
route.post('/api/pricing/country/search', controller.search);

module.exports = route;