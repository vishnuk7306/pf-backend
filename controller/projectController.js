const projectModel = require("../model/projectModel")

// addproject

exports.addProjectController= async(req,res)=>{
    const {title,language,Projectoverview,github,weblink} = req.body
    const userId = req.userId
    const projectimg = req.file.filename
    try{
        const existingProject = await projectModel.findOne({github})
        if(existingProject){
           res.status(402).json("project alreday existing..!!!")

        }else{
             const newProject = new projectModel({title,language,Projectoverview,github,weblink,projectimg,userId})
            await newProject.save()
            res.status(200).json(newProject)
            
        }

    }catch(err){
        res.status(404).json(err)
    }

}

// get projects 3

exports.getOnlyThreeProjects= async(req,res)=>{
   
    try{
        const result = await projectModel.find().limit(3)
        res.status(200).json(result)

    }catch(err){
        res.status(403).json(err)
    }    

}

// get all projects

exports.getAllProjets= async(req,res)=>{
    const searchKey = req.query.search
  
    try{
         const result = await projectModel.find({language:{$regex:searchKey,$options:"i"}})
         res.status(200).json(result)
    }catch(err){
        res.status(403).json(err)
    }

}

// byid
exports.getProjectByID= async(req,res)=>{
     const userId = req.userId
     try{
        const result = await projectModel.find({userId})
        res.status(200).json(result)

     }catch(err){
        res.status(403).json(err)
     }
}

// edit project
exports.editProjectController= async(req,res)=>{
   const id = req.params.id
   const userId = req.userId
   const {title,language,Projectoverview,github,weblink,projectimg} = req.body
   const reuploadedImg = req.file?req.file.filename:projectimg
  
   try{
    const result = await projectModel.findByIdAndUpdate({_id:id},{
        title,language,Projectoverview,github,weblink,projectimg:reuploadedImg,userId
    },{new:true})
  
    await result.save()
    res.status(200).json(result)

   }catch(err){
    res.status(402).json(err)
   }
}

exports.deleteProject= async(req,res)=>{
   const {id} = req.params
   try{
    const result = await projectModel.findByIdAndDelete({_id:id})
    res.status(200).json(result)

   }catch(err){
    res.status(403).json(err)
   }
}

