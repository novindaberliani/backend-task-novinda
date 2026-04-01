const pool = require('../config/db');

// GET all students
const getAllStudents = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM students ORDER BY student_id ASC'
    );
    res.status(200).json({
      status: 'success',
      message: 'Data students retrieved successfully',
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// GET student by ID
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM students WHERE student_id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Student with ID ${id} not found`,
      });
    }

    res.status(200).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// POST create new student
const createStudent = async (req, res) => {
  try {
    const { name, email, phone, password_hash } = req.body;

    // Validation
    if (!name || !email || !password_hash) {
      return res.status(400).json({
        status: 'fail',
        message: 'Name, email, and password_hash are required',
      });
    }

    const result = await pool.query(
      'INSERT INTO students (name, email, phone, password_hash) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, phone || null, password_hash]
    );

    res.status(201).json({
      status: 'success',
      message: 'Student created successfully',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error creating student:', error);
    
    // Handle duplicate email
    if (error.code === '23505') {
      return res.status(409).json({
        status: 'fail',
        message: 'Email already exists',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// PUT update student by ID
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, password_hash } = req.body;

    // Check if student exists
    const checkResult = await pool.query(
      'SELECT * FROM students WHERE student_id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Student with ID ${id} not found`,
      });
    }

    const result = await pool.query(
      'UPDATE students SET name = $1, email = $2, phone = $3, password_hash = $4 WHERE student_id = $5 RETURNING *',
      [name, email, phone, password_hash, id]
    );

    res.status(200).json({
      status: 'success',
      message: 'Student updated successfully',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error updating student:', error);
    
    if (error.code === '23505') {
      return res.status(409).json({
        status: 'fail',
        message: 'Email already exists',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// DELETE student by ID
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM students WHERE student_id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'fail',
        message: `Student with ID ${id} not found`,
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Student deleted successfully',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};