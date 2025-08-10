//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of city we created
const vehiclePricing = require(pathHandler.vehiclePricingModelPath);

//importing controllers that we created
const controller = require(pathHandler.vehiclePricingControllerPath);

//creating router
const express = require("express");
const route = new express.Router();


/**
 *  @description Root Route
 *  @method GET /
 */
// API


route.post('/api/pricing/vehicle-pricing', controller.create);
route.patch('/api/pricing/vehicle-pricing/:id', controller.update);
// route.get('/api/pricing/vehicle-pricing', controller.find);
route.post('/api/pricing/vehicle-pricing/paginate', controller.paginate)
route.delete('/api/pricing/vehicle-pricing/:id', controller.delete)




module.exports = route;