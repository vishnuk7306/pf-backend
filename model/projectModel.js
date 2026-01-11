const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true

    },
    Projectoverview:{
        type:String,
        required:true
    },
    github:{
        type:String,
        required:true,
        unique:true
    },
    weblink:{
        type:String,
        required:true
    },
    projectimg:{
        type:String,
        required:true

    },
    userId:{
         type:String,
        required:true

    }


})

const projectModel = mongoose.model("projectModel",projectSchema)

module.exports = projectModel