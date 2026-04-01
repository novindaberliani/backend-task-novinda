const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

// GET all students
router.get('/', getAllStudents);

// GET student by ID
router.get('/:id', getStudentById);

// POST create new student
router.post('/', createStudent);

// PUT update student by ID
router.put('/:id', updateStudent);

// DELETE student by ID
router.delete('/:id', deleteStudent);

module.exports = router;