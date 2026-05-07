import exp from "express";
import { UserModel } from "../models/UserModel.js";
import { config } from "dotenv";
import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";
const { sign } = jwt;
export const userApp = exp.Router();
import { upload } from "../config/multer.js";
import { uploadToCloudinary } from "../config/cloudinaryUpload.js";
import cloudinary from "../config/cloudinary.js";
import { verifyToken } from "../middlewares/verify.js";

config();

//Route for register
userApp.post(
  "/users",
  upload.single("profileImageUrl"),
  async (req, res, next) => {
    let cloudinaryResult;

    try {
      const newUser = req.body;
      const { email } = req.body;

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: email });
      if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
      }

      // Upload image to cloudinary if file exists
      if (req.file) {
        cloudinaryResult = await uploadToCloudinary(req.file.buffer);
        newUser.profileImageUrl = cloudinaryResult.secure_url;
      }

      // Hash password
      newUser.password = await hash(newUser.password, 12);

      // Create and save document
      const newUserDoc = new UserModel(newUser);
      await newUserDoc.save();

      res.status(201).json({ message: "User created" });
    } catch (err) {
      console.error("Error creating user:", err);

      // Cleanup: delete image from cloudinary if database save failed
      if (cloudinaryResult?.public_id) {
        await cloudinary.uploader.destroy(cloudinaryResult.public_id);
      }

      next(err);
    }
  },
);


//Route for Login
userApp.post("/login", async (req, res) => {
  //console.log(req.body)
  //get user cred obj
  const { email, password } = req.body;
  //find user by email
  const user = await UserModel.findOne({ email: email });
  //if use not found
  if (!user) {
    return res.status(400).json({ message: "Invalid email" });
  }
  //compare password
  const isMatched = await compare(password, user.password);
  //if passwords not matched
  if (!isMatched) {
    return res.status(400).json({ message: "Invalid password" });
  }
  //creating the jwt
  const signedToken = sign(
    {
      id: user._id,
      email: email,
      Mob_num: user.Mob_num,
      Name: user.Name,
      profileImageUrl: user.profileImageUrl,
    },
    process.env.SECRET_KEY,
    {
      expiresIn: "1h",
    },
  );

  //set token to res header as httpOnly cookie
  res.cookie("token", signedToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  //removing the password from user a  document
  let userObj = user.toObject();
  delete userObj.password;

  //send res
  res
    .status(200)
    .json({ message: "login success", payload: userObj, token: signedToken });
});

//Route Logout
userApp.get("/logout", (req, res) => {
  //delete token from cookie storage
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  //send res
  res.status(200).json({ message: "Logout success" });
});

// get user details-(user profile)
userApp.get("/user", verifyToken(), async (req, res) => {
  try {

    const user = await UserModel.findOne({});

    if (!user) {
      return res.status(404).json({ message: "No user found" });
    }

    // Send res
    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
});


userApp.put('/password', verifyToken(), async (req, res) => {
  //Get current and new password from request body
  const { currentPassword, newPassword } = req.body
  // No change if both are same
  if (currentPassword === newPassword) {
    return res.status(400).json({ message: "Current password and New password shouldn't be the same" })
  }

  //Next find if user typed password and password in db matches
  //Get user from db
  const user = await UserModel.findById(req.user.id)
  //Check if both matches
  const isMatched = await compare(currentPassword, user.password)
  if (!isMatched) {
    return res.status(400).json({ message: "Current password is incorrect" })
  }
  // Hash the new updated password
  const hashedPassword = await hash(newPassword, 12)
  // Replace old password with new hashed password
  user.password = hashedPassword
  // Save 
  await user.save()
  // Send response 
  res.status(200).json({ message: "Password updated successfully" })
})

//soft delete
userApp.put("/deactivate", verifyToken(), async (req, res, next) => {
  //get modified user from client
  try {
    const { isUserActive } = req.body;
    const userDoc = await UserModel.findById(req.user.id);
    if (!userDoc) {
      res.status(404).json({ message: "user not found" })
    }
    userDoc.isUserActive = isUserActive;
    await userDoc.save();

    //send response
    res.status(200).json({ message: "User Deactivated", payload: userDoc });
  }
  catch (err) {
    console.log("Error is : ", err);
  }

});