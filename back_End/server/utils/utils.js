const pathHandler = require("../../pathHandler");
const bcrypt = require('bcrypt');

//importing pathhandler
const mongoose = require("mongoose");
const {
  check
} = require("express-validator");
const util = require('util');
//importing model of user we created
const User = require(pathHandler.userModelPath);
const Admin = require(pathHandler.adminModelPath);


exports.createTextIndex = () => {
  try {
    User.collection.createIndex({
      userName: 'text',
      userEmail: 'text',
      userPhone: 'text'
    }, {
      name: 'userSearchIndex', // Specify the custom name for the index
    });
    console.log('Text index created successfully');
  } catch (error) {
    console.error('Failed to create text index:', error);
  }
}


exports.paginateUsers = (users, page, limit) => {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedUsers = users.slice(startIndex, endIndex);
  const totalPages = Math.ceil(users.length / limit);

  return {
    users: paginatedUsers,
    currentPage: page,
    totalPages: totalPages
  };
}


exports.sendErrorResponse = (res, errorMessage) => {
  res.send({
    errorMessage,
    success: false,
  });
};

exports.sendSuccessResponse = (res, successMessage) => {
  res.send({
    successMessage,
    success: true,
  });
};

exports.bugger = (...args) => {
  const trace = new Error().stack.split('\n')[2];
  const fileName = trace.match(/\((.*):\d+:\d+\)/)[1];
  const lineNumber = trace.match(/:\d+:\d+\)/)[0].slice(1, -1);

  console.log(`[${fileName}:${lineNumber}]`, ...args.map(arg => util.inspect(arg, false, null, true)));
}

exports.checkValidMongooseId = (value) => {
  return mongoose.Types.ObjectId.isValid(value);

}

exports.authenticateAdmin = async (adminEmailInputToCheck, adminPasswordInputToCheck) => {
  const admin = await Admin.findOne({
    adminEmailInputToCheck
  });

  if (!admin) {
    return false;
  }

  const passwordsMatch = await bcrypt.compare(adminPasswordInputToCheck, admin.adminPassword);
  return passwordsMatch ? admin : false;
}