const debug = require('debug')('controller:userController')
//importing pathhandler
const pathHandler = require("../../pathHandler");

const fileSaver = require(pathHandler.fileSaverMiddlewarePath);

//importing model of user we created

const User = require(pathHandler.userModelPath);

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

        // const {
        //     userName,
        //     userEmail,
        //     userPhone,
        // } = req.body;

        try {
            const user = new User(req.body);
            const savedUser = await user.save();

            const pageOnUserIs = await findUserPageById(savedUser._id, 5)

            const responseToSend = {
                savedUser: savedUser,
                pageOnUserIs: pageOnUserIs
            }
            console.log(responseToSend);

            sendSuccessResponse(res, responseToSend)

        } catch (err) {
            sendErrorResponse(res, err.errors || {
                errors: "Some error occurred while creating a create operation"
            })
        }
    };



// Retrieve and return all users / Retrieve and return a single user

exports.find = async (req, res) => {
    try {
        const id = req.query.id;

        let query;
        if (id) {
            query = User.findById(id);
        } else {
            query = User.find();
        }

        const data = await query;

        if (!data) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: err.message || "Error occurred while retrieving user information"
        });
    }
};


exports.update = async (req, res) => {
    try {

        const errors = {};

        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }

        const id = req.params.id;

        // Find the user by ID
        const oldUser = await User.findById(id);

        if (!oldUser) {
            errors.userId = `Cannot update user with ID ${id}. User not found!`
        }
        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed');
            error.errors = errors;
            throw (error);
        }

        // Update the Olduser's properties
        oldUser.userProfile = req.body.userProfile;
        oldUser.userName = req.body.userName;
        oldUser.userEmail = req.body.userEmail;
        oldUser.userCountry = req.body.userCountry;
        oldUser.userCountryCallingCode = req.body.userCountryCallingCode;
        oldUser.userPhone = req.body.userPhone;

        // Save the updated user, which triggers the pre-validation hooks
        const updatedUser = await oldUser.save();

        const pageOnUserIs = await findUserPageById(updatedUser._id, 5)

        const responseToSend = {
            updatedUser: updatedUser,
            pageOnUserIs: pageOnUserIs
        }


        sendSuccessResponse(res, responseToSend)

    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: "Error updating user information"
        })
    }
};



// Delete a user with specified user id in the request
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id);

        const deletedUser = await User.findByIdAndDelete(id);

        const errors = {}
        if (!deletedUser) {
            errors.userId = `Cannot delete user with ID ${id}. User not found!`
        }
        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed');
            error.errors = errors;
            throw (error);
        }
        sendSuccessResponse(res, "User was deleted successfully!")
    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: `Could not delete user with ID ${id}`
        })
    }
};

// Delete a mANY userS with specified user ids in the request

exports.deleteMany = async (req, res) => {
    try {
        console.log(req);
        const {
            userIds
        } = req.body;

        const result = await User.deleteMany({
            _id: {
                $in: userIds
            }
        });

        if (result.deletedCount === 0) {
            return res.status(404).send({
                message: "No users were found with the provided IDs",
            });
        }

        res.send({
            message: "Users were deleted successfully!"
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while deleting users",
        });
    }
};

exports.search = async (req, res) => {
    try {
        const searchQuery = req.body.term;

        // Perform the text search query in MongoDB using a text index
        const results = await User.find({
            $or: [{
                    userName: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for name
                {
                    userEmail: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for email
                {
                    userPhone: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for phone
            ],
        }).exec();

        res.json(results); // Return the array of matching users as JSON
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred during the search'
        });
    }
};

// exports.search = async (req, res) => {
//     try {

//         const searchQuery = req.body.term;

//         const results = await User.find({
//             $text: {
//                 $search: searchQuery
//             }
//         }).exec();

//         res.json(results);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred during the search'
//         });
//     }
// };


exports.paginate = async (req, res) => {
    try {


        const {
            pageNumber,
            pageSize,
            length,
            start: startIndex,
            searchTerm,
            draw,
            columns,
            order
        } = req.body;


        const page = parseInt(pageNumber) // Current page number
        const limit = parseInt(pageSize) // Number of users per page
        const endIndex = startIndex + parseInt(length); // Calculate the start and end indices based on the page and limit
        const searchQuery = searchTerm.replace(/^\s+|\s+$/g, ''); //get search Query


        const pipeline = []; //CREATE PIPELINE

        //PART:1=>MATCH SEARCH RESULS WITH SEARCH QUERY 

        pipeline.push({
            $match: {
                $or: [{
                        userName: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        userEmail: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        userPhone: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                ],
            },
        });

        // PART2:=> SORT aND EXTRACT SORTING

        const sortColumnIndex = order[0].column;
        const sortColumnDirection = order[0].dir;
        const sortColumnData = columns[sortColumnIndex].data;

        let sortCriteriaObj = {};

        if (sortColumnData === 'userName') {
            sortCriteriaObj.userName = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'userEmail') {
            sortCriteriaObj.userEmail = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === null) {
            sortCriteriaObj.userCountryCallingCode = (sortColumnDirection === 'asc' ? 1 : -1);
            sortCriteriaObj.userPhone = (sortColumnDirection === 'asc' ? 1 : -1);
            // sortCriteriaObj.userPhone = (sortColumnDirection === 'asc' ? 1 : -1);
        }

        pipeline.push({
            $sort: sortCriteriaObj
        });

        // PART3:=>NOW  GET TOTAL MATCHED COUNT ON SERVER AND SAVE IS AS FIELD STOR DATA ON ARRAY

        pipeline.push({
            $group: {
                _id: null, //group by nothing want all output in onw
                totalCount: {
                    $count: {} //want count of documents at stage
                },
                data: {
                    $push: '$$ROOT' //$$ROOT=>refers current documents and push that docuent it into  the data field as array of objects
                },
            },
        });

        // PART4:=>NOW  USe SLICE TO PAGINATE PART OF DATABASE

        pipeline.push({
            $project: {
                _id: 0,
                recordsTotal: {
                    $ifNull: ['$totalCount', 0] // Rename totalCount to recordsTotal For OUTPUT INTERFACE
                },
                data: {
                    $slice: ['$data', (page - 1) * limit, limit], //  get paginated data
                },
            },
        });

        // PART5:=>NOW  USE SIZE  TO CALCULATE PAGINATE PART DATA COUNT

        pipeline.push({
            $project: {
                recordsTotal: 1,
                recordsFiltered: {
                    $size: '$data' // Calculate recordsFiltered based on paginated 'data' array size
                },
                data: 1,
            },
        });


        // PERFORM AGGREGATION ON STAGE
        const result = await User.aggregate(pipeline);
        debug(result)
        let resultToSend = {
            recordsTotal: 0,
            recordsFiltered: 0,
            data: []
        };

        if (result.length > 0) {
            resultToSend = result[0];
        }

        res.json(resultToSend);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred while paginating users.',
        });
    }
};





// exports.paginate = async (req, res) => {
//     try {


//         //get all users count from
//         const allUsersCount = await User.find().count();

//         //get search results
//         const searchQuery = req.body.searchTerm;

//         let userIDs = await User.find({
//             $or: [{
//                     userName: {
//                         $regex: searchQuery,
//                         $options: 'i'
//                     }
//                 }, // Case-insensitive match for name
//                 {
//                     userEmail: {
//                         $regex: searchQuery,
//                         $options: 'i'
//                     }
//                 }, // Case-insensitive match for email
//                 {
//                     userPhone: {
//                         $regex: searchQuery,
//                         $options: 'i'
//                     }
//                 }, // Case-insensitive match for phone
//             ],
//         }).exec();




//         //get sort object

//         const {
//             draw,
//             columns,
//             order
//         } = req.body;

//         // Extract the sorting parameters
//         const sortColumnIndex = order[0].column;
//         const sortColumnDirection = order[0].dir;
//         const sortColumn = columns[sortColumnIndex].data;

//         // Create the sorting criteria for sorting
//         let sortCriteriaObj = {
//             column: sortColumnIndex,
//             dir: sortColumnDirection,
//         };

//         if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'asc') {
//             sortCriteriaObj = {
//                 userName: 1
//             };
//         } else if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'desc') {
//             sortCriteriaObj = {
//                 userName: -1
//             };
//         } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'asc') {
//             sortCriteriaObj = {
//                 userEmail: 1
//             };
//         } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'desc') {
//             sortCriteriaObj = {
//                 userEmail: -1
//             };
//         } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'asc') {
//             sortCriteriaObj = {
//                 userName: 1
//             };
//         } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'desc') {
//             sortCriteriaObj = {
//                 userName: -1
//             };
//         }


//         const sortedUsers = await User.find({
//             _id: {
//                 $in: userIDs
//             }
//         }).sort(sortCriteriaObj);

//         userIDs = sortedUsers;










//         const page = parseInt(req.body.pageNumber) // Current page number
//         const limit = parseInt(req.body.pageSize) // Number of users per page
//         const length = parseInt(req.body.length);

//         // Calculate the start and end indices based on the page and limit
//         const startIndex = parseInt(req.body.start)
//         const endIndex = startIndex + length;

//         console.log("startIndex=", startIndex);
//         console.log("endIndex=", endIndex);
//         console.log("pageNo=", page);
//         console.log("limit=", limit);



//         const totalCount = userIDs.length;  // Get the total count of matching users

//         // console.log(userIDs);
//         // Extract the subset of users based on the calculated indices

//         const usersSubset = userIDs.slice(startIndex, endIndex);

//         const totalPages = totalCount / limit;
//         const recordsFiltered = usersSubset.length


//         // Return the paginated users as JSON

//         res.json({
//             recordsTotal: allUsersCount,
//             recordsFiltered: totalCount,
//             data: usersSubset,
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred while paginating users.',
//         });
//     }
// };

exports.sort = async (req, res) => {
    try {


        // console.log("req body of sort api=" + JSON.stringify(req.body.sortCriteria));
        sortCriteriaObj = req.body.sortCriteria

        console.log(sortCriteriaObj);

        if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
                userName: 1
            };
        } else if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
                userName: -1
            };
        } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
                userEmail: 1
            };
        } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
                userEmail: -1
            };
        } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
                userName: 1
            };
        } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
                userName: -1
            };
        }

        console.log(sortCriteriaObj);


        // const filed = 'userName'
        // const direction = 1;

        // sortCriteria = {
        //     filed,
        //     direction
        // }


        // if (req.body.sortCriteria.column==0) {

        // }
        // Retrieve the user IDs from the previous API output

        const userIDs = req.body.userIDs;

        // Use the retrieved user IDs to find the users and sort them
        const users = await User.find({
            _id: {
                $in: userIDs
            }
        }).sort(sortCriteriaObj); // Replace "fieldName" with the actual field you want to sort by

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred while sorting users.',
        });
    }
};

//     try {

//   

//         // const {
//         //     column,
//         //     dir
//         // } = req.body.sortCriteria;



//         // // Create the sorting criteria for MongoDB
//         // const sortCriteria = {};
//         // sortCriteria[column] = dir === 'asc' ? 1 : -1;
//         // console.log(sortCriteria);



//         const result =  await User.find().sort({
//                 'userName': 1
//             })
//             .then(users => {
//                 console.log(users);
//                 // res.send(users)
//             })


//         // const sortedResults= await User.find().sort({'0':1}).skip(90)
//         // console.log(sortedResults);


//         //Perform the sorting operation in MongoDB
//         // const sortedResults = await User.find({
//         //     _id: {
//         //         $in: req.body.userIDs
//         //     }
//         // }).sort(sortCriteria).exec();
//         // console.log("rsponse at sort api end ", sortedResults);
//         // res.json(sortedResults);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred while sorting users.',
//         });
//     }
// };



// exports.paginate = async (req, res) => {
//     try {

//         console.log(req.body);
//         // const page = parseInt(req.body.page) || 1; // Current page number
//         // const limit = parseInt(req.body.limit) || 5; // Number of users per page
//         const page = parseInt(req.body.pageNumber) || 1; // Current page number
//         const limit = parseInt(req.body.pageSize) || 5; // Number of users per page


//         //   const term = req.term;
//         //   console.log(term);

//         // Retrieve the user IDs from the response of the other API
//         const userIDs = req.userIDs;


//         // Get the total count of matching users
//         const totalCount = userIDs.length;



//         // Perform the database query using pagination and the retrieved user IDs
//         const users = await User.find({
//                 _id: {
//                     $in: userIDs
//                 }
//             })
//             .skip((page - 1) * limit)
//             .limit(limit);


//         // Return the paginated users as JSON
//         //   console.log(users);
//         res.json({
//             users,
//             totalUsers: totalCount,
//             currentPage: page,
//             totalPages: Math.ceil(totalCount / limit),
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred while paginating users.',
//         });
//     }
// };


async function findUserPageById(id, limit) {
    try {
        console.log(id);
        const users = await User.find().sort({
            userName: 1
        });
        const userIndex = users.findIndex((user) => user._id.equals(id));
        if (userIndex !== -1) {
            const userPage = Math.floor(userIndex / limit) + 1;
            return userPage;
        } else {
            throw new Error('User not found');
        }
    } catch (err) {
        console.error('Error finding user page:', err.message);
        throw err; // Rethrow the error to handle it outside the function.
    }
}