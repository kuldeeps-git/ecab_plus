//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of city we created
const Admin = require(pathHandler.adminModelPath);


//importing controllers that we created
const controller = require(pathHandler.adminControllerPath);

//creating router
const express = require("express");


const route = new express.Router();





/**
 *  @description Root Route
 *  @method GET /
 */
// API


route.post('/api/admin/setup-admin', controller.create);





module.exports = route;