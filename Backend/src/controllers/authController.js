const {user} = require("../model/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");


exports.registerUser = async(req,res)=>{
    try{
        console.log("Login API hit");
        const {name,age,email,password} = req.body;
         // basic validation
    if (!name || !email || !password || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newUser = new user({
        name,
        age,
        email,
        password
    });
    await newUser.save();
    res.send({sucess:true,data:newUser});
    }
    catch(err){
        return res.status(400).json({
            sucess:false,
            message:err.message
        })
    }
}

exports.LoginUser = async(req,res)=>{

    try{    
    const {email,password} = req.body;
    const user1 = await user.findOne({email:email});
    if(!user1){
        return res.status(400).send("Invalid Credentials");
    }
    const passwordMatched = await bcrypt.compare(password,user1.password);
    if(!passwordMatched){
        return res.status(400).send({success:false,messgage:"Invalid Password"});
    }
    const token = jwt.sign({_id:user1._id},"<mySecretKey>",
        {
        expiresIn:"8h"
        }
        );
    res.cookie("token",token);
    return res.status(200).json({
        success:true,data:user1
    })
}
catch(err){
    return res.status(500).json({
        success:false,
        message:"Something went wrong"
    })
}

}

exports.LogoutUser = async(req,res)=>{
    res.cookie("token",null,{expires:new Date(Date.now())});
    res.send("Logout successful");
}

