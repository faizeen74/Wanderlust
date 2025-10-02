const express=require("express");
const router=express.Router();
module.exports=router;
const User=require("../model/user.js");
const wrapAsync=require("../utils/wrapAsync.js");
const passport = require("passport");
const { signup, signupForm, loginForm, login, logout } = require("../controllers/users.js");

// signup route
router.get("/signup",signupForm);

// signup route
router.post("/signup",wrapAsync(signup));

// login route
router.get("/login",loginForm);

// login route
router.post("/login",passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),wrapAsync(login));

// logout route
router.get("/logout",logout);