//importing pathhandler
const pathHandler = require("../../pathHandler");

const fileSaver = require(pathHandler.fileSaverMiddlewarePath);

// importing model of vehicle we created
const VehicleType = require(pathHandler.vehicleTypeModelPath);

// create and save Vehicel 

const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);

exports.create =
    async (req, res) => {

        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }

        try {
            console.log(req.body);
            const vehicleType = new VehicleType(req.body);
            const savedVehicleType = await vehicleType.save();


            res.send({
                successMessage: savedVehicleType,
                success: true
            })
        } catch (err) {
            console.log(err);
            res.send({
                errorMessage: err.errors || "Some error occurred while creating a create operation",
                success: false
            });
        }

    };

//get all vehicles

exports.find = async (req, res) => {

    try {

        const id = req.query.id;

        let query;
        if (id) {
            query = VehicleType.findById(id);
        } else {
            query = VehicleType.find();
        }

        const data = await query;

        if (!data) {
            return sendErrorResponse(res, "Vehicle type not found")
        }

        res.send(data);
    } catch (err) {
        return sendErrorResponse(res, err.errors || "Error occurred while retrieving Vehicle information")

    }
};

//update vehicles


exports.update = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).send({
                message: "Data to update cannot be empty",
            });
        }

        console.log("body ===", req.body);
        const id = req.params.id;

        // Find the vehicele by ID
        const oldVehicle = await VehicleType.findById(id);

        if (!oldVehicle) {
            return res.status(404).send({
                message: `Cannot update Vehicle with ID ${id}. Vehicle not found!`,
            });
        }

        // Update the Oldvehicele's properties
        oldVehicle.vehicleType = req.body.vehicleType;
        if (req.body.vehicleImage) {
            oldVehicle.vehicleImage = req.body.vehicleImage;
        }


        // Save the updated Vehicle, which triggers the pre-validation hooks
        const updatedVehicle = await oldVehicle.save();

        res.send({
            successMessage: updatedVehicle,
            success: true
        })

    } catch (err) {
        sendErrorResponse(res, err.errors || "Error updating vehicele information", )
    }
};
// const {
//     body,
//     validationResult
// } = require('express-validator')

// const createValidationRules = [
//     body('vehicleType').notEmpty().withMessage('vehicleType is required'),
//     body('vehicleImage').notEmpty().withMessage('vehicleImage is required'),
// ];