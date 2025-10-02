const Joi = require("joi");
const joi=require("joi");

module.exports.listingSchema= joi.object({
    listing: joi.object({
        title: joi.string().required(),
        description: joi.string().required(),
        image:joi.string().allow("",null),
        price: joi.string().required(),
        location:joi.string().required(),
        country:joi.string().required(),
}).required()
});

module.exports.reviewSchema= Joi.object({
    review: joi.object({
        rating: joi.number().required(),
        comment:joi.string().required(),
    }).required()
});