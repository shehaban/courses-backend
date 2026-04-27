// import { courses } from '../data/courses.js'
import Course from '../models/course.model.js'
import { validationResult } from "express-validator";
import httpStatusText from '../utils/httpStatusText.js'
import { asyncHandler } from '../middlewares/asyncWrapper.js';
import { AppError } from '../utils/AppError.js';


export const getAllCourses = asyncHandler( async (req, res) => {
  
  // get all courses from DB using Course Model
  // $gt -> return the prices grater than 200 
  // const courses = await Course.find({}, { $gt: 200 })

  const query = req.query

  const limit = query.limit || 10
  const page = query.page || 1
  // page 3 -> 3 - 1 = 2 * 2 -> skip 4 products
  const skip = (page - 1) * limit

  const courses = await Course.find({}, { "__v": false }).limit(limit).skip(skip)

  res.json({status: httpStatusText.SUCCESS, data: {courses} });
})

export const getCourse = asyncHandler( async (req, res, next) => {
  // const courseId = +req.params.courseId; // '+' -> to parse it to a number because req return string
  // const course = courses.find((course) => course.id === courseId);

  const course = await Course.findById(req.params.courseId)
  if (!course) {
    const error = new AppError('not foudn the Course!', 404, httpStatusText.FAIL)
    return next(error)
    // return res.status(404).json({ status: httpStatusText.FAIL, data: null });
  }
  return res.json({status: httpStatusText.SUCCESS , data: {course} });
  // try{
  // } catch(e) {
  //   return res.status(400).json({status: httpStatusText.FAIL, error: e.message})
  // }
})

// export const getCourse = async (req, res) => {
//   const courseId = +req.params.courseId; // '+' -> to parse it to a number because req return string
//   const course = courses.find((course) => course.id === courseId);

//   try{
//     const course = await Course.findById(req.params.courseId)
//     if (!course) {
//       return res.status(404).json({ status: httpStatusText.FAIL, data: null });
//     }
//     return res.json({status: httpStatusText.SUCCESS , data: {course}});
//   } catch(e) {
//     return res.status(400).json({status: httpStatusText.FAIL, error: e.message})
//   }
// }

export const addCourse = asyncHandler (async (req, res, next) => {
    // if(!(req.body.title) || !(req.body.price)) {
    //     return res.status(400).json({error: 'title and price is REQUIRED!'})
    // }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const error = new AppError(errors.array(), 401, httpStatusText.ERROR )
      return next(error)
    }

    // const course = { id: courses.length + 1, ...req.body };
    // courses.push(course);

    const newCourse = new Course(req.body)
    await newCourse.save()

    res.status(201).json({status: httpStatusText.SUCCESS, data: {course: newCourse} });
})

export const updateCourse = asyncHandler( async (req, res, next) => {
  
    const courseId = req.params.courseId;

    const errors = validationResult(req)

    if(!errors.isEmpty()){
      return next( new AppError(errors.array(), 400, httpStatusText.FAIL ))
    } 
  
    // let course = courses.find((course) => course.id === courseId)
  // try{
    // we should add the new: true to return the updated Obj not the old Obj
    const updatedCourse = await Course.findByIdAndUpdate(courseId, {$set: {...req.body}}, {new: true })
    if(!updatedCourse) {
      const error = new AppError(null, 404, httpStatusText.FAIL)
      return next(error)
    }
  
    // course = {...course, ...req.body}
  
    return res.status(200).json({status: httpStatusText.SUCCESS, data: {course: updatedCourse}})
  // } catch(e) {
    // return res.status(400).json({error: httpStatusText.ERROR, data: e.message})
  // }
  
})

export const deleteCourse = asyncHandler( async (req, res) => {
    const courseId = req.params.courseId;

      await Course.findByIdAndDelete(courseId)
    
      // courses.filter((course) => course.id !== courseId)
    
      return res.status(200).json({status: httpStatusText.SUCCESS, data: null })

})
