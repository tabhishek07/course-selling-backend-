const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const { User, Course, Purchase } = require("../db/db"); // adjust path if needed
const { auth } = require("../middleware/auth.js");
require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET;

// zod schema >>>>>>>>>>>>>

const schema = z.object({
  email: z.string().min(5).max(50).email(),
  password: z
    .string()
    .min(6)
    .max(40)
    .regex(/[a-z]/, "Password must have one lowercase letter")
    .regex(/[A-Z]/, "Password must have one uppercase letter")
    .regex(/[0-9]/, "Password must have one number(0-9)")
    .regex(/[!@#$%&*?]/, "Password must have one special character"),
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
});

const signupHandler = async (req, res) => {
  try {
    // validate request

    const parsed = schema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: " invalid credentials",
        errors: parsed.error.errors,
      });
    }

    const { email, password, firstName, lastName } = parsed.body;

    const existingUser = await User.findOne({
      email: email,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exist !",
      });
    }

    // password hashing

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      email: email,
      password: hashedPassword,
      firstName: firstName,
      lastName: lastName,
    });

    res.status(200).json({
      message: " You are signed up !",
    });
  } catch (err) {
    console.log("Signup error : ", err);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const loginHandler = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    const userExist = await User.findOne({
      email: email,
    });

    if (!userExist) {
      res.status(409).json({
        message: "User doesn't exist ! Please signup !",
      });
      return;
    }

    // password check

    const isValidPassword = await bcrypt.compare(password, userExist.password);

    if (!isValidPassword) {
      return res.status(400).json({
        message: "Incorrect password !",
      });
    }

    const token = jwt.sign(
      {
        id: userExist._id.toString(),
      },
      JWT_SECRET,
      {
        expiresIn: "24h",
      }
    );

    res.status(200).json({
      token,
    });
  } catch (err) {
    console.log("Login error : ", err);
    res.status(500).json({
      message: "Something went wrong !",
    });
  }
};

const purchaseHandler = async (req, res) => {
  try {
    const userId = req.userId;
    const courseId = req.body.courseId;

    // check if course exist

    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({
        message: "Course not found !",
      });
      return;
    }

    // check if already purchased

    const alreadyPurchased = await Purchase.findOne({ userId, courseId });
    if (alreadyPurchased) {
      res.status(409).json({
        message: "Course already purchased",
      });
      return;
    }

    // create purchase

    await Purchase.create({
      userId: userId,
      courseId: courseId,
    });

    res.status(200).json({
      message: "Course purchased successfully !",
    });
  } catch (err) {
    console.log("Error while purchasing", err);
    res.status(500).json({
      message: "Something went wrong ",
    });
  }
};

module.exports = {
  signupHandler,
  loginHandler,
  purchaseHandler,
};
