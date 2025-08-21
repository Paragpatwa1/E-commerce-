import express from "express";
import {
  registerController,
  loginController,
  testController,
  forgotPasswordController,
   updateProfileController,
} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
// import { forgotPasswordController } from "../controllers/authController.js";
//router object
const router = express.Router();

router.post("/register", registerController);

//LOGIN

router.post("/login", loginController);

//forgot password route || post
router.post("/forgot-password", forgotPasswordController);

//test route

router.get("/test", requireSignIn, isAdmin, testController);

//Protected user route auth
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});

router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

//update profile
router.put("/profile", requireSignIn, updateProfileController);

export default router;
