const { Router } = require("express");

const courseRouter = Router();

courseRouter.get("/preview", function(req, res){
    res.json({
        message: "inside preview all courses"
    })
});


courseRouter.get("/purchase", function(req, res){
    res.json({
        message: "inside purchase courses"
    })
});

module.exports = {
    courseRouter: courseRouter
}