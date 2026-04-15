import express from "express";
import * as courseController from "../controller/courses.controller.js";
import schemaValidator from "../middlewares/schemaValidator.js";

const Route = express.Router();

Route.route("/")
  .get(courseController.getAllCourses)
  .post(
    schemaValidator(),
    courseController.addCourse
  );

Route.route("/:courseId")
  .get(courseController.getCourse)
  .patch(courseController.updateCourse)
  .delete(courseController.deleteCourse);

export default Route;
