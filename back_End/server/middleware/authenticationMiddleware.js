const pathHandler = require("../../pathHandler"); // importing paths

const debug = require('debug')('cmiddleware:auth');
const jwt = require('jsonwebtoken');
const secretKey = process.env.AUTH_SECRET_KEY;
const {
  sendErrorResponse,
  sendSuccessResponse
} = require(pathHandler.utilsPath);
const authenticationMiddleware = (req, res, next) => {


  /**
   * @description cookie base approach to authenticate
   */

  // const authToken = req.headers['x-auth-token']

  // debug('Received token:', authToken); // Log the received token
  // console.log("secretKey", secretKey);

  // if (!authToken) {
  //   return res.status(401).json({
  //     message: 'Unauthorized'
  //   });
  // }

  // try {
  //   const decodedToken = jwt.verify(authToken, secretKey);
  //   console.log(decodedToken);
  //   req.userData = decodedToken; // Store user data in request for further processing
  //   next(); // Allow the request to proceed
  // } catch (error) {
  //   console.log(error);
  //   return res.status(401).json({
  //     message: 'Unauthorized'
  //   });
  // }



  /**
   * session based approach
   */
  try {

    console.log(req.session);
    const isAuthenticated = !!req.session.adminId;
    console.log(isAuthenticated, "session");
    if (isAuthenticated) {
      next();
    }
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      message: 'Unauthorized'
    });
  }

};

module.exports = authenticationMiddleware;