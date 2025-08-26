const jwt = require("jsonwebtoken");
require("dotenv").config()

const JWT_SECRET = process.env.JWT_SECRET;

const auth =  (req, res, next) =>{

    console.log("inside auth file")

    const token = req.headers.token;

    if(!token){
        res.status(401).json({
            message: "Token missing. Not authenticated !"
        })
        return;
    }

    try {
        const response =  jwt.verify(token, JWT_SECRET );
        req.userId = response.user._id;
        next()
    } catch (err) {
        console.log("JWT verification fialed : ", err);
        res.status(403).json({
            message: "Invalid or expired token"
        })
        
    }


}

module.exports ={
    auth,
}