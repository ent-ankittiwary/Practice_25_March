const mongoose = require("mongoose");

const DBConnect = () => {
  try {
    mongoose.connect("mongodb://localhost:27017/Practice_25Mar");
    
  } catch (err) {
    console.log("Connection to DB Failed");
  } 
};

module.exports = DBConnect;
