const express = require("express");
const {users} = require("../../Day-4/data.js");
const app = express()
app.get("/", (req,res)=>{
    res.send("Welcome to Express");
});

app.listen(6002, ()=>{
    console.log("server is started");
});