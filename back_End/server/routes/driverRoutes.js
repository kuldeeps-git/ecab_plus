//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of user we created
const Driver = require(pathHandler.driverModelPath);

//importing controllers that we created
const controller = require(pathHandler.driverControllerPath);

//creating router
const express = require("express");
const route = new express.Router();


const fileSaverMiddleware = require(pathHandler.fileSaverMiddlewarePath);




/**
 *  @description Root Route
 *  @method GET /
 */


// route.get('/', services.homeRoutes);



// API

route.post('/api/drivers/list', fileSaverMiddleware('driverProfile', 'Driver', pathHandler.driversImagePath), controller.create);
route.patch('/api/drivers/list/:id', fileSaverMiddleware('driverProfile', 'Driver', pathHandler.driversImagePath), controller.update);
route.get('/api/drivers/list', controller.find);
// route.post('/api/drivers/:id', fileSaver, controller.update);
route.delete('/api/drivers/list/:id', controller.delete);
route.post('/api/drivers/list/delete', controller.deleteMany);
route.post('/api/drivers/list/paginate', controller.paginate)
// route.post('/api/drivers/list/search', controller.search);
// route.post('/api/drivers/list/sort', controller.sort);

module.exports = route;