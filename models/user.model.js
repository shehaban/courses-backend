import mongoose from "mongoose";
import validator from "validator"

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
    }
})

export default mongoose.model("User", userSchema)