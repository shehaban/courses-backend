import mongoose from "mongoose";
import validator from "validator"
import { userRole } from "../utils/userRoles.js";

const userSchema = mongoose.Schema({
    firstName: {
        type: String, 
        required: true
    }, 
    lastName: {
        type: String, 
        required: true
    }, 
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [ validator.isEmail, "faild must be a valid email." ]
    }, 
    password: {
        type: String, 
        required: true
    },
    token: {
        type: String
    }, 
    role: {
        type: String,
        enum: [userRole.ADMIN, userRole.MANAGER, userRole.USER],
        default: userRole.USER
    }, 
    avatar: {
        type: String,
        default: '/uploads/profile.png'
    }
})

export default mongoose.model("User", userSchema)