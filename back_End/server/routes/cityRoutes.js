//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of city we created
const City = require(pathHandler.cityModelPath);

//importing services that  we created
const services = require(pathHandler.servicesPath);

//importing controllers that we created
const controller = require(pathHandler.cityControllerPath);

//creating router
const express = require("express");


const route = new express.Router();





/**
 *  @description Root Route
 *  @method GET /
 */
// API


route.post('/api/pricing/city', controller.create);
route.patch('/api/pricing/city/:id', controller.update);
route.get('/api/pricing/city', controller.find);
route.post('/api/pricing/city/paginate', controller.paginate)




module.exports = route;