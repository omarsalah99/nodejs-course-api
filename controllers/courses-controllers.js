const { validationResult } = require('express-validator');
const Course = require('../models/course.model')
const status = require('../utils/httpStatusText');
const asyncWrapper = require('../middleware/asyncWrapper');



const getAllCourses = async (req, res) => {
    const query = req.query

    const hasPagination =
        query.page !== undefined || query.limit !== undefined

    try {
        let courses
        let pagination = null
        if (hasPagination) {
            const limit = Number(query.limit ?? 10)
            const page = Number(query.page ?? 1)
            if (
                !Number.isInteger(limit) || limit < 1 ||
                !Number.isInteger(page) || page < 1
            ) {
                return res.status(400).json({
                    status: status.FAIL,
                    data: [],
                    message: "Page and limit must be positive integers"
                })
            }
            const skip = (page - 1) * limit
            const [result, totalCourses] = await Promise.all([
                Course.find({}, { "__v": false })
                    .skip(skip)
                    .limit(limit),

                Course.countDocuments()
            ])

            courses = result

            pagination = {
                currentPage: page,
                limit: limit,
                totalCourses: totalCourses,
                totalPages: Math.ceil(totalCourses / limit)
            }

        } else {
            courses = await Course.find({}, { "__v": false })
        }
        res.status(200).json({
            status: status.SUCCESS,
            data: {
                courses: courses,
                pagination: pagination
            },
            message: "Courses retrieved successfully"
        })

    } catch (error) {
        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}
const getSingleCourse = asyncWrapper(
    async (req, res) => {
        const course = await Course.findById(req.params.id, { "__v": false })

        if (!course) {
            return res.status(404).json({
                status: status.FAIL,
                data: [],
                message: "Course Not Found"
            })
        }

        res.status(200).json({
            status: status.SUCCESS,
            data: course,
            message: "Course Retrieved Successfully"
        })
    })
const addNewCourse = async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        const message = errors.array().map(arrayMsg => arrayMsg.msg)
        return res.status(400).json({
            status: status.FAIL,
            data: [],
            message: message
        });
    }
    try {
        const newCourse = new Course(req.body)
        await newCourse.save()
        res.status(201).json({
            status: status.SUCCESS,
            data: newCourse,
            message: "Course added successfully"
        })
    } catch (error) {
        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}
const updateCoursePatch = async (req, res) => {
    const courseId = req.params.id
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        const message = errors.array().map(arrayMsg => arrayMsg.msg)
        return res.status(400).json({ errors: message });
    }
    try {
        const updatedCourse = await Course.findByIdAndUpdate(courseId, { $set: { ...req.body } }, { new: true })
        if (!updatedCourse) {
            return res.status(404).json({
                status: status.FAIL,
                data: [],
                message: "Course Not Found"
            })
        }
        res.status(200).json({
            status: status.SUCCESS,
            data: updatedCourse,
            message: "Course Updated Successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }

}
const updateCouresPut = async (req, res) => {
    const courseId = req.params.id
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        const message = errors.array().map(arrayMsg => arrayMsg.msg)
        return res.status(400).json({ errors: message });
    }
    try {
        const updatedCourse = await Course.findByIdAndUpdate(courseId, req.body, { new: true, overwrite: true, runValidators: true })
        if (!updatedCourse) {
            return res.status(404).json({
                status: status.FAIL,
                data: [],
                message: "Course Not Found"
            })
        }


        res.status(200).json({
            status: status.SUCCESS,
            data: updatedCourse,
            message: "Course Updated Successfully"
        });
    } catch (error) {
        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}
const deleteCourse = async (req, res) => {
    try {
        const courseId = req.params.id
        const deletedCourse = await Course.findByIdAndDelete(courseId)
        if (!deletedCourse) {
            return res.status(404).json({
                status: status.FAIL,
                data: [],
                message: "Course Not Found"
            })
        }
        res.status(200).json({
            status: status.SUCCESS,
            data: deletedCourse,
            message: "course has been deleted"
        })
    } catch (error) {
        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}

module.exports = {
    getAllCourses,
    getSingleCourse,
    addNewCourse,
    updateCoursePatch,
    updateCouresPut,
    deleteCourse
}