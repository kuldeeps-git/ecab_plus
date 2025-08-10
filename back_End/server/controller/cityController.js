const controllerDebug = require('debug')('controller:cityController');
//importing pathhandler
const pathHandler = require("../../pathHandler");

const fileSaver = require(pathHandler.fileSaverMiddlewarePath);

// importing model of vehicle we created
const City = require(pathHandler.cityModelPath);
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
            const city = new City(req.body);
            const savedCity = await city.save();
            console.log(savedCity);
            sendSuccessResponse(res, savedCity)
        } catch (err) {
            sendErrorResponse(res, err.errors || {
                errors: "Some error occurred while creating a create operation"
            })

        }

    };

//get all Cities

exports.find = async (req, res) => {

    try {
        const countryName = req.query.countryName
        const id = req.query.id;
        let query;
        if (id) {
            query = City.findById(id);
        } else if (countryName) {
            query = City.find({
                countryName
            }).lean().select('cityName serviceArea');
        } else {
            query = City.find();
        }

        let data = await query;


        if (!data) {
            sendErrorResponse(res, err)
        }

        sendSuccessResponse(res, data)
    } catch (err) {
        sendErrorResponse(res, err.message || {
            errors: "Error occurred while retrieving Vehicle information"
        })
    }
};

// try {
//     console.log(req.body);
//     const city = new City(req.body);
//     const savedCity = await city.save();
//     console.log(savedCity);
//     sendSuccessResponse(res, savedCity)
// } catch (err) {
//     sendErrorResponse(res, err.errors || {
//         errors: "Some error occurred while creating a create operation"
//     })

// }

exports.update = async (req, res) => {
    if (!req.body) {
        sendErrorResponse(res, "Content cannot be empty!")
    }
    try {
        const errors = {};
        console.log("body ===", req.body);

        const id = req.params.id;

        const {
            countryName,
            cityName,
            serviceArea
        } = req.body;

        const oldCity = await City.findById(id);

        if (!oldCity) {
            errors.cityId = `Cannot update Zone with ID ${id}. Zone not found!`
        }
        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed');
            error.errors = errors;
            throw (error);
        }

        // Update the OldZone's properties
        oldCity.countryName = countryName;
        oldCity.cityName = cityName;
        oldCity.serviceArea = serviceArea;

        // Save the updated City, which triggers the pre-validation hooks

        const updatedCity = await oldCity.save({
            new: true,
            runValidators: true
        });
        console.log(updatedCity);
        sendSuccessResponse(res, updatedCity)

    } catch (err) {
        if (err.name === 'MongoServerError' && err.code === 2 && err.codeName === 'BadValue') {
            err.errors = {
                ...err.errors,
                serviceArea: 'PLEASE UPDATE VALIDA POLYGON LOOP'
            }
        }
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while Updating operation"
        })
    }
};


exports.paginate = async (req, res) => {
    try {

        console.log(req.body);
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

        //part -1=> get country data from country model 

        pipeline.push({
            $lookup: {
                from: 'Country', // The name of the collection from where you want data 
                localField: 'countryName',
                foreignField: '_id',
                as: 'countryData',
            },
        });

        //PART-2 => destruct country data of all documen t to one single documents array 

        pipeline.push({
            $unwind: '$countryData', // Unwind the array produced by the lookup
        }, )

        //PARt-3=> replace counry name field from countrydata 

        pipeline.push({
            $addFields: {
                countryName: '$countryData.countryName', // Replace the countryName field with the actual country name
            },
        }, )

        //PART =>4 remove country data 

        pipeline.push({
            $project: {
                countryData: 0, // Exclude the countryData field from the output
            }
        })

        //PART:5=>MATCH SEARCH RESULS WITH SEARCH QUERY 

        pipeline.push({
            $match: {
                $or: [{
                        countryName: {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        cityName: {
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

        if (sortColumnData === 'countryName') {
            sortCriteriaObj.countryName = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'cityName') {
            sortCriteriaObj.cityName = (sortColumnDirection === 'asc' ? 1 : -1);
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
        const result = await City.aggregate(pipeline);

        controllerDebug(result)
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
        sendErrorResponse(res, err.errors || {
            errors: "'An error occurred while paginating users.'"
        })
    }
};