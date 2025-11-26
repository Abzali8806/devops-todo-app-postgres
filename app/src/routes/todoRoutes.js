const express = require('express');
const { body, param } = require('express-validator');
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats,
} = require('../controllers/todoController');

const router = express.Router();

// Validation middleware
const validateTodoCreation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('due_date')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date'),
];

const validateTodoUpdate = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
  body('completed')
    .optional()
    .isBoolean()
    .withMessage('Completed must be a boolean'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('due_date')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid ISO 8601 date'),
];

const validateId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer'),
];

// Routes
/**
 * @route   GET /api/todos/stats
 * @desc    Get todo statistics
 * @access  Public
 */
router.get('/stats', getTodoStats);

/**
 * @route   GET /api/todos
 * @desc    Get all todos
 * @query   completed - Filter by completion status (true/false)
 * @query   priority - Filter by priority (low/medium/high)
 * @access  Public
 */
router.get('/', getAllTodos);

/**
 * @route   GET /api/todos/:id
 * @desc    Get todo by ID
 * @access  Public
 */
router.get('/:id', validateId, getTodoById);

/**
 * @route   POST /api/todos
 * @desc    Create a new todo
 * @access  Public
 */
router.post('/', validateTodoCreation, createTodo);

/**
 * @route   PUT /api/todos/:id
 * @desc    Update a todo
 * @access  Public
 */
router.put('/:id', validateId, validateTodoUpdate, updateTodo);

/**
 * @route   DELETE /api/todos/:id
 * @desc    Delete a todo
 * @access  Public
 */
router.delete('/:id', validateId, deleteTodo);

module.exports = router;
