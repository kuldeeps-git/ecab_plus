const debug = require('debug')('controller:login');
//importing pathhandler
const pathHandler = require("../../pathHandler");

const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');

const fs = require('fs');

const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);



const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


const Admin = require(pathHandler.adminModelPath);
const secretKey = process.env.AUTH_SECRET_KEY


// const RSA_PRIVATE_KEY = fs.readFileSync('./demos/private.key');

exports.login = async (req, res) => {
    try {
        const {
            Email,
            Password
        } = req.body;
        debug(req.body);

        const admin = await Admin.findOne({
            adminEmail: Email
        });
        if (!admin) {
            return sendErrorResponse(res, "Couldn't find admin");
        }

        const passwordsMatch = await bcrypt.compare(Password, admin.adminPassword);
        if (!passwordsMatch) {
            return sendErrorResponse(res, 'Invalid credentials');
        }
        /***
         * @description Thisis cookie base approach to login
         */
        // const token = jwt.sign({
        //     adminId: admin._id
        // }, secretKey, {
        //     expiresIn: '1h'
        // });


        // const cookieOptions = {
        //     domain: 'localhost',
        //     secure: false,
        //     httpOnly: true,
        //     sameSite: 'none',
        // };


        // res.cookie('authToken', token, cookieOptions).json({
        //     successMessage: 'Login successful',
        //     success: true,
        //     token: token
        // });


        /**
         * @description this is  session based approach
         */

        req.session.adminId = admin._id;
        console.log(req.session, "Session");
        sendSuccessResponse(res, 'Login successful')






    } catch (error) {
        console.error(error);
        sendErrorResponse(res, "Internal server error");
    }
};

exports.logout = (req, res) => {
    // res.clearCookie('authToken').json({
    //     message: 'Logout successful'
    // });
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            sendErrorResponse(res, 'Error occurred during logout');
        } else {
            sendSuccessResponse(res, 'Logout successful');
        }
    });
};

exports.checkAuth = (req, res) => {
    console.log(req.session, "My Session");
    const isAuthenticated = !!req.session.adminId;
    console.log(isAuthenticated, "isAuthenticated");
    res.json(isAuthenticated);
}