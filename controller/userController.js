
const userModel = require("../model/userModel")
const jwt = require("jsonwebtoken")

// register
exports.registerController= async(req,res)=>{
  const {username,email,password} = req.body
    try{
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            res.status(402).json("user already existing")

        }else{
            const newUser = new userModel({username,email,password,github:"",linkedin:"",profilePic:""})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    }catch(err){
        res.status(404).json(err)
    }
}






// login

exports.loginController= async(req,res)=>{
    const {email,password}= req.body
    try{
        const existingUser = await userModel.findOne({email,password})
        if(existingUser){
            const token = jwt.sign({userId:existingUser._id},process.env.PASSWORD)
            res.status(200).json({user:existingUser,token})

        }else{
            res.status(403).json("incorrect email or password")
        }

    }catch(err){
        res.status(404).json(err)
    }

}








// profile update

exports.editUserProfile= async(req,res)=>{
    const {username,password,github,linkedin,profilePic} = req.body
    const reUplodedimg = req.file?req.file.filename: profilePic
    const userId = req.userId
    try{
        const result = await userModel.findByIdAndUpdate({_id:userId},{
            username,password,github,linkedin,profilePic:reUplodedimg
        },{new:true})
        await result.save()
        res.status(200).json(result)

    }catch(err){
        res.status(403).json(err)
    }

}


