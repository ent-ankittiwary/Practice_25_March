const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
    },
    age:{
        type:Number,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:{
            validator: function(value){
                return validator.isEmail(value);
            },
            message:"This email is not valid",
        },
    },
    password:{
        type:String,
        required:true,
        validate:{
            validator: function(value){
                return validator.isStrongPassword(value,{
                    minLength:8,
                    minLowercase:1,
                    minUppercase:1,
                    minNumbers:1,
                    minSymbols:1,
                });
            },
            message:"Invalid Password",
            },
        }
    })
userSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return
    }
    this.password = await bcrypt.hash(this.password,10);
})

    const user = mongoose.model("user",userSchema);
    module.exports = {user};