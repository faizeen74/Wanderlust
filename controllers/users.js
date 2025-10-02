const Listing=require("../model/listing");
const Review=require("../model/review");
const User=require("../model/user");


module.exports.signupForm=(req,res)=>{
    res.render("users/signup.ejs");
};
module.exports.signup=async(req,res)=>{
    try{
    let {username, email,password}=req.body;
    const newUser= new User({email,username});
    const registeredUser=await User.register(newUser,password);
    console.log(registeredUser);
    req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to WanderLust!");
        res.redirect("/listings");
    })
    }catch(e){
        req.flash('error',e.message);
        res.redirect("/listings");
    }
};

module.exports.loginForm=(req,res)=>{
    res.render("users/login.ejs");
};
module.exports.login=async(req,res)=>{
    req.flash("welcome to WanderLust!");
    res.redirect("/listings");

};

module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you have been successfully logged out!");
        res.redirect("/listings");
    })
};