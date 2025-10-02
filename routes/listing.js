const express=require("express");
const router=express.Router();
const wrapAsync= require("../utils/wrapAsync.js");
const Listing=require("../model/listing.js");
const { isLoggedIn,isOwner,validateListing } = require("../middelware.js");
const listingController= require("../controllers/listing.js");
const multer=require("multer");
const {storage}= require("../cloudConfig.js");
const upload=multer({storage})


// Main Route
router.get('/',wrapAsync(listingController.index));


//new Route
router.get('/new',isLoggedIn,listingController.renderNewForm);

//show route
router.get('/:id', wrapAsync(listingController.showListings));

//create route
router.post('/',isLoggedIn, upload.single("listing[image]"),validateListing,
wrapAsync(listingController.createListings));



//edit route
router.get('/:id/edit',isLoggedIn,isOwner,wrapAsync(listingController.editListings));


//update route
router.put("/:id",isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateListings));


//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteListings));


module.exports=router;