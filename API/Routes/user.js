import express from 'express'
import { login, profile, register, users } from '../Controllers/user.js';
import {Authenticated} from "../Middlewares/auth.js"

const router = express.Router();

// register user
// @api - api/user/register
router.post("/register",register)

// login user
// @api - api/user/login
router.post("/login",login)

// get all users
// @api - api/user/all
router.get("/all",users)

// get user profile
router.get("/profile",Authenticated,profile);


export default router;