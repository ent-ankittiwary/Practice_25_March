const express = require("express");
const DBConnect = require("./config/database");
const {authRouter} = require("./routes/userAuth");
const app = express();
app.use(express.json());
const cookieParser = require("cookie-parser");
app.use(cookieParser());


const cors = require("cors");
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use("/api/auth",authRouter);
app.get("/",async(req,res)=>{
    res.send("server is setup");
})
app.use((req, res) => {
    res.status(404).send("This page doesn't exist");
});



async function StartServer(){
    try{
        await DBConnect();
        console.log("connection to DB successful");
        app.listen(9198,(req,res)=>{
            console.log("app is listening on port 9198");
        })
    }
    catch(err){
        console.log("Something went Wrong while connecting to Database");
    }
}
StartServer();
