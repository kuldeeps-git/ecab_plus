const controllerDebug = require('debug')('controller:vehicelPricingController');
const pathHandler = require("../../pathHandler"); //importing pathhandler
const VehiclePricing = require(pathHandler.vehiclePricingModelPath); // importing model of vehicle we created
const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);

const Pricing = require(pathHandler.vehiclePricingModelPath);


/**
 * 
 * @param {*} req 
 * @param {*} res 
 */


exports.create =
    async (req, res) => {

        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }
        try {

            const pricing = new VehiclePricing(req.body);
            const savedPricing = await pricing.save();

            const pageOnUserIs = await findPricingPageById(savedPricing._id, 5)

            const responseToSend = {
                savedPricing: savedPricing,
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




exports.update = async (req, res) => {
    if (!req.body) {
        sendErrorResponse(res, "Content cannot be empty!");
    }

    try {
        const errors = {};
        const id = req.params.id;

        const {
            countryId,
            cityId,
            vehicleTypeId,
            minFare,
            basePrice,
            basePriceDistance,
            unitDistancePrice,
            unitTimePrice,
            maxSpace,
            driverProfitPercentage,
            pricingType,
        } = req.body;

        const oldVehiclePricing = await VehiclePricing.findById(id);

        if (!oldVehiclePricing) {
            errors.vehiclePricing = `Cannot update Vehicle Pricing with ID ${id}. Vehicle Pricing not found!`;
        }

        if (Object.keys(errors).length > 0) {
            const error = new Error('Validation failed');
            error.errors = errors;
            throw error;
        }

        console.log(req.body);
        // Update the oldVehiclePricing's properties
        // oldVehiclePricing.countryId = countryId;
        // oldVehiclePricing.cityId = cityId;
        // oldVehiclePricing.vehicleTypeId = vehicleTypeId;
        oldVehiclePricing.basePriceDistance = basePriceDistance;
        oldVehiclePricing.minFare = minFare;
        oldVehiclePricing.basePrice = basePrice;
        oldVehiclePricing.unitDistancePrice = unitDistancePrice;
        oldVehiclePricing.unitTimePrice = unitTimePrice;
        oldVehiclePricing.maxSpace = maxSpace;
        oldVehiclePricing.driverProfitPercentage = driverProfitPercentage;
        if (pricingType) {
            oldVehiclePricing.pricingType = pricingType;
        }

        // Save the updated VehiclePricing, which triggers the pre-validation hooks
        const updatedVehiclePricing = await oldVehiclePricing.save({
            new: true,
            runValidators: true,
        });


        const pageOnUserIs = await findPricingPageById(updatedVehiclePricing._id, 5)

        const responseToSend = {
            savedPricing: updatedVehiclePricing,
            pageOnUserIs: pageOnUserIs
        }


        sendSuccessResponse(res, responseToSend);

    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while updating operation"
        });
    }
};


// Delete a Pricing with specified pricing id in the request
exports.delete = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id);
        const deletedPricing = await Pricing.findByIdAndDelete(id);

        if (!deletedPricing) {
            errors.pricing = `Cannot delete pricing with ID ${id}. User not found!`
        }
        sendSuccessResponse(res, "User was deleted successfully!")
    } catch (err) {
        console.log(err);
        sendErrorResponse(res, err.errors || {
            errors: "Some error occurred while creating a create operation"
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
                localField: 'countryId',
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
                countryId: '$countryData', // Replace the countryName field with the actual country name
            },
        }, )

        //PART =>4 remove country data 

        pipeline.push({
            $project: {
                countryData: 0, // Exclude the countryData field from the output
            }
        })


        // Part 5: get CITY  data from CITY model 
        pipeline.push({
            $lookup: {
                from: 'City',
                localField: 'cityId',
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
                cityId: '$cityData',
            },
        });

        // Part 8: Remove cityData from the output
        pipeline.push({
            $project: {
                cityData: 0,
            },
        });

        // Part 9: get vehicle  data from vehicle model 
        pipeline.push({
            $lookup: {
                from: 'VehicleType',
                localField: 'vehicleTypeId',
                foreignField: '_id',
                as: 'vehicleTypeData',
            },
        });

        // Part 10:destruct vejhicled data of all document to one single documents array 
        pipeline.push({
            $unwind: '$vehicleTypeData',
        });

        // Part 11: Add vehicleTypeId as vehicleTypeName to the output
        pipeline.push({
            $addFields: {
                vehicleTypeId: '$vehicleTypeData',
            },
        });

        // Part 12: Remove vehicleTypeData from the output
        pipeline.push({
            $project: {
                vehicleTypeData: 0,
            },
        });


        //PART:13=>MATCH SEARCH RESULS WITH SEARCH QUERY 

        pipeline.push({
            $match: {
                $or: [{
                        'countryId.countryName': {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        'cityId.cityName': {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                    {
                        'vehicleTypeId.vehicleType': {
                            $regex: searchQuery,
                            $options: 'i' //for case insensitive
                        }
                    },
                ],
            },
        });


        // PART14:=> SORT aND EXTRACT SORTING

        const sortColumnIndex = order[0].column;
        const sortColumnDirection = order[0].dir;
        const sortColumnData = columns[sortColumnIndex].data;

        let sortCriteriaObj = {};

        if (sortColumnData === 'countryId.countryName') {
            sortCriteriaObj['countryId.countryName'] = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'cityId.cityName') {
            sortCriteriaObj['cityId.cityName'] = (sortColumnDirection === 'asc' ? 1 : -1);
        } else if (sortColumnData === 'vehicleTypeId.vehicleType') {
            sortCriteriaObj['vehicleTypeId.vehicleType'] = (sortColumnDirection === 'asc' ? 1 : -1);
        }
        controllerDebug(sortColumnData, sortCriteriaObj)
        pipeline.push({
            $sort: sortCriteriaObj
        });

        // PART15:=>NOW  GET TOTAL MATCHED COUNT ON SERVER AND SAVE IS AS FIELD STOR DATA ON ARRAY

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

        // PART16:=>NOW  USe SLICE TO PAGINATE PART OF DATABASE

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

        // PART17:=>NOW  USE SIZE  TO CALCULATE PAGINATE PART DATA COUNT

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

        const result = await VehiclePricing.aggregate(pipeline);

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
        controllerDebug(error)

        sendErrorResponse(res, error.errors || {
            errors: "'An error occurred while paginating PRICINGS.'"
        })
    }
};


async function findPricingPageById(id, limit) {
    try {
        console.log(id);
        const pricings = await Pricing.find().sort({
            countryId: 1
        });
        const pricingIndex = pricings.findIndex((pricing) => pricing._id.equals(id));
        if (pricingIndex !== -1) {
            const pricingPage = Math.floor(pricingIndex / limit) + 1;
            return pricingPage;
        } else {
            throw new Error('PRicing not found');
        }
    } catch (err) {
        console.error('Error finding PRicing page:', err.message);
        throw err; // Rethrow the error to handle it outside the function.
    }
}