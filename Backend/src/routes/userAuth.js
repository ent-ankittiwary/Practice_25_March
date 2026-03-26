const express = require("express");
const { LoginUser, registerUser, LogoutUser } = require("../controllers/authController");

const authRouter =  express.Router();

authRouter.post("/signup",registerUser);
authRouter.post("/login",LoginUser);
authRouter.post("/logout",LogoutUser);

module.exports = {authRouter}