const express = require("express")
const cors = require("cors")
require("dotenv").config()
const router = require("./router/router")


const pfserver = express()
pfserver.use(cors())
pfserver.use(express.json())
pfserver.use(router)
require("./dbconnection/dbconnection")
pfserver.use("/upload",express.static("./upload"))

const PORT = 3000 || process.env.PORT

pfserver.listen(PORT,()=>{
    console.log("server created");
    
})

pfserver.get("/",(req,res)=>{
    res.status(200).send("<h1>vishnu k</h1>")
})
