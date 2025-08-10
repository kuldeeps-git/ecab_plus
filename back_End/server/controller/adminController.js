const debug = require('debug')('controller:adminController')
//importing pathhandler
const pathHandler = require("../../pathHandler");
const bcrypt = require('bcrypt');



//importing model of user we created

const Admin = require(pathHandler.adminModelPath);

const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);


// create and save new user

exports.create =

    async (req, res) => {
        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }

        try {
            const {
                Email,
                Password
            } = req.body;



            // Hash the password
            const hashedPassword = await bcrypt.hash(Password, 10);

            // Create the admin
            const admin = new Admin({
                adminEmail: Email,
                adminPassword: hashedPassword
            });

            await admin.save();

            sendSuccessResponse(res, 'Admin account created successfully');
        } catch (error) {
            console.log(error);
            sendErrorResponse(res, 'Internal server error');
        }
    };