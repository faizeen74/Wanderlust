const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync= require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema, reviewSchema}=require('../Schema.js');
const Review=require("../model/review.js");
const Listing=require("../model/listing.js");
const{validateReview,isLoggedIn,isReviewAuthor}=require("../middelware.js");
const { createReview, deleteReview, destroyReview } = require("../controllers/reviews.js");





// review route (Post method)
router.post("/",isLoggedIn,validateReview,wrapAsync(createReview));


// review delete route
router.delete("/:reviewId", isLoggedIn,isReviewAuthor,wrapAsync(destroyReview));

module.exports=router;