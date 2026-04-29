import User from "../models/user.model.js";
import { query, validationResult } from "express-validator";
import httpStatusText from '../utils/httpStatusText.js'
import { asyncHandler } from "../middlewares/asyncWrapper.js";
import { AppError } from "../utils/AppError.js";
import bcrypt from "bcryptjs";
import JWT from "jsonwebtoken"
import generateJWT from '../utils/generateJWT.js'

// get all users
export const getAllUsers = asyncHandler ( async (req, res, next) => {
    const query = req.query
    
    const limit = query.limit || 10
    const page = query.page || 1
    const skip = (page - 1) * limit

    const users = await User.find({}, { "__v": false, 'password': false }).limit(limit).skip(skip)
    return res.status(200).json({status: httpStatusText.SUCCESS, data: {users: {users}}})
})

// add user
// export const addUser = asyncHandler( async (req, res, next) => {
//     const errors = validationResult(req)
//     if(!errors.isEmpty()){
//         const error = new AppError( errors.array(), 404, httpStatusText.ERROR )
//         return next(error)
//     }

//     const newUser = await User.create(req.body)
//     return res.status(201).json({status: httpStatusText.SUCCESS, data: { user: {newUser} }})

// })

// get user by id
export const getUser = asyncHandler( async (req, res, next) => {
    const user = await User.findById(req.params.userId)
    if(!user) {
        const error = new AppError('not found the User!', 404, httpStatusText.FAIL)
        return next(error)
    }
    return res.status(200).json({status: httpStatusText.SUCCESS, data: { user }})
})

// register
export const register = asyncHandler (async (req, res, next) => {
    const { firstName, lastName, email, password, role } = req.body

    const oldUser = await User.findOne({ email: email })
    if(oldUser) {
        const error = new AppError('user is already exists.', 400, httpStatusText.FAIL)
        return next(error)
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new User ({
        firstName, 
        lastName, 
        email,
        password: hashedPassword,
        role,
        avatar: req.file.filename
    })

    const token = generateJWT({ email: newUser.email, id: newUser._id, role: newUser.role })
    newUser.token = token

    await newUser.save()

    return res.status(201).json({status: httpStatusText.SUCCESS, data: { newUser }})

})

// login
export const login = asyncHandler (async (req, res, next) => {
    const { email, password } = req.body 
    if(!email || !password) {
        const error = new AppError( 'email and password should be valid! ', 400, httpStatusText.ERROR )
        return next(error)
    }
    const user = await User.findOne({ email: email })
    if(!user) {
        const error = new AppError( 'user not found! ', 400, httpStatusText.ERROR )
        return next(error)
    }
    const matchedPassword = await bcrypt.compare(password, user.password)

    if(user && matchedPassword){

        const token = generateJWT({email: user.email, id: user._id, role: user.role})

        return res.status(200).json({status: httpStatusText.SUCCESS, data: {token}})
    } else{
        const error = new AppError( 'somthing wrong! ', 500, httpStatusText.ERROR )
        return next(error)
    }

})