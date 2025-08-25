const { Router } = require("express");

const userRouter = Router(); 

userRouter.post("/signup", function(req, res){
    res.json({
        message: "inside signup"
    })
});


userRouter.post("/login",  function(req, res){
    res.json({
        message: "inside login "
    })
});


userRouter.get("/purchases", function(req, res){
    res.json({
        message: "inside all courses purchased by user"
    })
});

module.exports = {
    userRouter: userRouter
}