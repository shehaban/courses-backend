import express from "express"
import * as usersController from "../controller/users.controller.js";
import verifyToken from '../middlewares/verifyToken.js'
import { userRole } from "../utils/userRoles.js";
import allowedTo from "../middlewares/allowedTo.js";
import multer from "multer";
import AppError from "../utils/AppError.js";
import httpStatusText from "../utils/httpStatusText.js";

const router = express.Router()

const diskStorage = multer.diskStorage({
    destination: function (req, file, callback) {
        console.log('File', file);
        callback(null, 'uploads')
    },
    filename: function (req, file, callback) {
        const ext = file.mimetype.split('/')[1];
        const fileName = `user-${Date.now()}.${ext}`
        callback(null, fileName)
    }
})

const fileFilter = (req, file, callback) => {
    const fileType = file.mimetype.split('/')[0];
    if (fileType === 'image') {
        return callback(null, true)
    } else {
        return callback(new AppError('file must be an image.', 401, httpStatusText.ERROR))
    }
}

const uplaod = multer({ storage: diskStorage, fileFilter })

router.route('/')
    .get(verifyToken, allowedTo(userRole.MANAGER), usersController.getAllUsers)
// .post(usersController.addUser)

router.route('/:userId')
    .get(usersController.getUser)

router.route('/register')
    .post(uplaod.single('avatar'), usersController.register)

router.route('/login')
    .post(usersController.login)

export default router; 