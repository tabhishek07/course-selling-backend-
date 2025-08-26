const { Router } = require("express");
require("dotenv").config();
const { signupHandler, loginHandler, purchaseHandler } = require("../controllers/userController.js");
const { auth } = require("../middleware/auth.js");

const secret = process.env.JWT_SECRET;

const userRouter = Router();

userRouter.post("/signup", signupHandler)

userRouter.post("/login", loginHandler);

userRouter.get("/purchases",auth, purchaseHandler);

module.exports = {
  userRouter: userRouter,
};
