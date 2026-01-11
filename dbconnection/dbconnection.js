const mongoose = require("mongoose")

const dbconnection = process.env.DBCONNECTION

mongoose.connect(dbconnection).then(res=>{
    console.log("connection string is connected");
    
}).catch(err=>{
    console.log(err);
    
})

