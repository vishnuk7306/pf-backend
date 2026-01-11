

const jwt = require("jsonwebtoken")

const jwtMiddleware= async(req,res,next)=>{
    try{
        const token = req.headers["authorization"].split(" ")[1]
        if(token){
            const verifiedToken = jwt.verify(token,process.env.PASSWORD)
            console.log(verifiedToken);
            req.userId = verifiedToken.userId
            next()

        }else{
            res.status(403).json('token missing autherization failed please login')
        }
        
        


    }catch(err){
        res.status(403).json(err)
    }

}

module.exports = jwtMiddleware