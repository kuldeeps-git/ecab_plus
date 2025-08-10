const debug = require('debug')('controller:driverController')
//importing pathhandler
const pathHandler = require("../../pathHandler");

const fileSaver = require(pathHandler.fileSaverMiddlewarePath);

//importing model of driver we created


const Driver = require(pathHandler.driverModelPath);
const VehicleType = require(pathHandler.vehicleTypeModelPath);


const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);


// create and save new driver

exports.create =

    async (req, res) => {


        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }
        console.log(req.body);
        // const {
        //     driverName,
        //     driverEmail,
        //     driverPhone,
        // } = req.body;

        try {
            const driver = new Driver(req.body);
            const savedDriver = await driver.save();


            const pageOnUserIs = await findDriverPageById(savedDriver._id, 5)

            const responseToSend = {
                savedDriver: savedDriver,
                pageOnUserIs: pageOnUserIs
            }
            console.log(responseToSend);

            sendSuccessResponse(res, responseToSend)

        } catch (err) {
            console.log(err);
            sendErrorResponse(res, err.errors || {
                errors: "Some error occurred while creating a create operation"
            })

        }
    };



// Retrieve and return all drivers / Retrieve and return a single driver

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
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while creating a create operation"
        })
    }
};


exports.update = async (req, res) => {

    try {

        const errors = {};
        const id = req.params.id;

        if (req.body.assignId) {
            try {
                if (req.body.assignId === "None") {
                    req.body.assignId = null;
                }
                const driver = await Driver.findByIdAndUpdate(id, {
                    assignedServiceType: req.body.assignId
                });

                const vehicle = await VehicleType.findById(req.body.assignId)
                sendSuccessResponse(res, vehicle);
                return;
            } catch (error) {
                console.log(error);
                sendErrorResponse(res, "Error assigning driver");
                return;
            }
        }


        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }
        debug(req.body);
        const {
            driverProfile,
            driverName,
            driverEmail,
            driverCountry,
            driverCountryCallingCode,
            driverPhone,
            driverCity,
        } = req.body;

        // Find the driver by ID
        const oldDriver = await Driver.findById(id);

        if (!oldDriver) {
            errors.driver = `Cannot update Vehicle Pricing with ID ${id}. Vehicle Pricing not found!`;
        }

        // Update the Olddriver's properties
        oldDriver.driverProfile = driverProfile
        oldDriver.driverName = driverName
        oldDriver.driverEmail = driverEmail
        oldDriver.driverCountry = driverCountry
        oldDriver.driverCountryCallingCode = driverCountryCallingCode
        oldDriver.driverPhone = driverPhone
        // oldDriver.driverStatus = driverStatus
        oldDriver.driverCity = driverCity
        // oldDriver.assignedServiceType = assignedServiceType

        // Save the updated driver, which triggers the pre-validation hooks
        const updatedDriver = await oldDriver.save({
            new: true,
            runValidators: true,
        });

        const pageOnDriverIs = await findDriverPageById(updatedDriver._id, 5)

        const responseToSend = {
            updatedDriver: updatedDriver,
            pageOnUserIs: pageOnDriverIs
        }

        sendSuccessResponse(res, responseToSend)

    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while updating operation"
        });
    }
};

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
        const limit = parseInt(pageSize) // Number of drivers per page
        const endIndex = startIndex + parseInt(length); // Calculate the start and end indices based on the page and limit
        const searchQuery = searchTerm.replace(/^\s+|\s+$/g, ''); //get search Query


        const pipeline = []; //CREATE PIPELINE

        //part -1=> get country data from country model 

        pipeline.push({
            $lookup: {
                from: 'Country', // The name of the collection from where you want data 
                localField: 'driverCountry',
                foreignField: '_id',
                as: 'countryData',
            },
        });


        //PART-2 => destruct country data of all document to one single documents array 

        pipeline.push({
            $unwind: '$countryData', // Unwind the array produced by the lookup
        }, )

        //PARt-3=> replace counry name field from countrydata 

        pipeline.push({
            $addFields: {
                driverCountry: '$countryData', // Replace the countryName field with the actual country Object
            },
        }, )

        //PART => remove country data 

        pipeline.push({
            $project: {
                countryData: 0, // Exclude the countryData field from the output
            }
        })


        // Part 5: get CITY  data from CITY model 
        pipeline.push({
            $lookup: {
                from: 'City',
                localField: 'driverCity',
                foreignField: '_id',
                as: 'cityData',
            },
        });



        // Part 6: destruct CITY data of all document to one single documents array 
        pipeline.push({
            $unwind: '$cityData',
        });



        // Part 7: replace counry name field from countrydata 
        pipeline.push({
            $addFields: {
                driverCity: '$cityData',
            },
        });

        // Part 8: Remove cityData from the output
        pipeline.push({
            $project: {
                cityData: 0,
            },
        });

        // Part 5: get VehicleType  data from VehicleType model 
        pipeline.push({
            $lookup: {
                from: 'VehicleType',
                localField: 'assignedServiceType',
                foreignField: '_id',
                as: 'vehicleTypeData',
            },
        });



        // Part 6: destruct VehicleType data of all document to one single documents array 
        // pipeline.push({
        //     $unwind: '$vehicleTypeData',
        // });



        // Part 7: replace assignedServiceType name field from countrydata
        pipeline.push({
            $addFields: {
                assignedServiceType: {
                    $cond: {
                        if: {
                            $eq: ['$assignedServiceType', null]
                        },
                        then: null,
                        else: {
                            $arrayElemAt: ['$vehicleTypeData', 0]
                        }
                    }
                },
            },
        });

        // Part 8: Remove cityData from the output
        pipeline.push({
            $project: {
                vehicleTypeData: 0,
            },
        });


        //PART:5=>MATCH SEARCH RESULTS WITH SEARCH QUERY 

        pipeline.push({
            $match: {
                $or: [{
                        driverName: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        driverEmail: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        driverPhone: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                ],
            },
        });

        // PART6:=> SORT aND EXTRACT SORTING

        const sortColumnIndex = order[0].column;
        const sortColumnDirection = order[0].dir;
        const sortColumnData = columns[sortColumnIndex].data;

        let sortCriteriaObj = {};

        if (sortColumnData === 'driverName') {
            sortCriteriaObj.driverName = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'driverEmail') {
            sortCriteriaObj.driverEmail = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'driverPhone') {
            sortCriteriaObj.driverPhone = (sortColumnDirection === 'asc' ? 1 : -1);
        }

        pipeline.push({
            $sort: sortCriteriaObj
        });

        // PART7:=>NOW  GET TOTAL MATCHED COUNT ON SERVER AND SAVE IS AS FIELD STOR DATA ON ARRAY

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

        // PART8:=>NOW  USe SLICE TO PAGINATE PART OF DATABASE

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

        // PART9:=>NOW  USE SIZE  TO CALCULATE PAGINATE PART DATA COUNT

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
        const result = await Driver.aggregate(pipeline);
        debug("resuly", result)

        let resultToSend = {
            recordsTotal: 0,
            recordsFiltered: 0,
            data: []
        };

        if (result.length > 0) {
            resultToSend = result[0];
        }

        res.json(resultToSend);

    } catch (err) {
        console.error(err);
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while creating a create operation"
        })
    }
};

// Delete a driver with specified driver id in the request
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;

        const deletedDriver = await Driver.findByIdAndDelete(id);

        if (!deletedDriver) {
            errors.driver = `Cannot delete driver with ID ${id}. User not found!`
        }
        sendSuccessResponse(res, "User was deleted successfully!")
    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while creating a create operation"
        })
    }
};

// Delete a mANY driverS with specified driver ids in the request

exports.deleteMany = async (req, res) => {
    try {
        console.log(req);
        const {
            driverIds
        } = req.body;

        const result = await User.deleteMany({
            _id: {
                $in: driverIds
            }
        });

        if (result.deletedCount === 0) {
            return res.status(404).send({
                message: "No drivers were found with the provided IDs",
            });
        }

        res.send({
            message: "Users were deleted successfully!"
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occurred while deleting drivers",
        });
    }
};

exports.search = async (req, res) => {
    try {
        const searchQuery = req.body.term;

        // Perform the text search query in MongoDB using a text index
        const results = await User.find({
            $or: [{
                    driverName: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for name
                {
                    driverEmail: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for email
                {
                    driverPhone: {
                        $regex: searchQuery,
                        $options: 'i'
                    }
                }, // Case-insensitive match for phone
            ],
        }).exec();

        res.json(results); // Return the array of matching drivers as JSON
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred during the search'
        });
    }
};


async function findDriverPageById(id, limit) {
    try {
        console.log(id);
        const drivers = await Driver.find().sort({
            driverName: 1
        });
        const driverIndex = drivers.findIndex((driver) => driver._id.equals(id));
        if (driverIndex !== -1) {
            const driverPage = Math.floor(driverIndex / limit) + 1;
            return driverPage;
        } else {
            throw new Error('User not found');
        }
    } catch (err) {
        console.error('Error finding driver page:', err.message);
        throw err; // Rethrow the error to handle it outside the function.
    }
}