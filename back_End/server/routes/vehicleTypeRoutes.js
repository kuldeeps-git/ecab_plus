//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of user we created
const VehicleType = require(pathHandler.vehicleTypeModelPath);

//importing services that  we created
const services = require(pathHandler.servicesPath);

//importing controllers that we created
const controller = require(pathHandler.vehicleTypeControllerPath);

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


route.post('/api/pricing/vehicle-type', fileSaverMiddleware('vehicleImage', 'VehicleType', pathHandler.vehicleImagePath), controller.create);
route.patch('/api/pricing/vehicle-type/:id', fileSaverMiddleware('vehicleImage', 'VehicleType', pathHandler.vehicleImagePath), controller.update);
route.get('/api/pricing/vehicle-type', controller.find);



module.exports = route;