import express from "express";
import * as courseController from "../controller/courses.controller.js";
import schemaValidator from "../middlewares/schemaValidator.js";
import verifyToken from "../middlewares/verifyToken.js";
import { userRole } from "../utils/userRoles.js";
import allowedTo from "../middlewares/allowedTo.js";

const Route = express.Router();

Route.route("/")
  .get(verifyToken, allowedTo( userRole.MANAGER, userRole.ADMIN ), courseController.getAllCourses)
  .post(
    verifyToken,
    schemaValidator(),
    courseController.addCourse
  );

Route.route("/:courseId")
  .get(courseController.getCourse)
  .patch(courseController.updateCourse)
  .delete(allowedTo(userRole.MANAGER), courseController.deleteCourse);

export default Route;
