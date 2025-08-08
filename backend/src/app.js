require("dotenv").config();
let express = require("express");
let bodyParser = require("body-parser");
let session = require("express-session");
let cors = require("cors");

let db = require("../db.js");
let router = require("./routers/adminlogin.js");

let app = express();


app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",  
    credentials: true
}));





app.use(session({
    secret: process.env.secretkey,  
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true
        
    }
}));



app.use("/", router);

module.exports = app;
