const { Router } = require("express");

const adminRouter = Router(); 

adminRouter.post("/signup", function(req, res){
    res.json({
        message: "inside signup"
    })
});

adminRouter.post("/login",  function(req, res){
    res.json({
        message: "inside login "
    })
});

adminRouter.post("/course", function(req, res){
    res.json({
        message: "inside admin /  create courses" 
    })
})

adminRouter.put("/course", function(req, res){
    res.json({
        message:"inside update course details"
    })
})

adminRouter.get("/course/bulk", function(req, res){
    res.json({
        message: "inside admin // get all created courses"
    })
})

module.exports = {
    adminRouter: adminRouter
}