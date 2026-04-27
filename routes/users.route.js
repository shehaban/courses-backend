import express from "express"
import * as usersController from "../controller/users.controller.js"; 
import verifyToken from '../middlewares/verifyToken.js'

const router = express.Router()

router.route('/')
    .get(verifyToken ,usersController.getAllUsers)
    // .post(usersController.addUser)

router.route('/:userId')
    .get(usersController.getUser)

router.route('/register')
    .post(usersController.register)

router.route('/login')
    .post(usersController.login)

export default router; 