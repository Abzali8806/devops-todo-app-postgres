const Todo = require('../models/Todo');
const { validationResult } = require('express-validator');

/**
 * Get all todos
 */
const getAllTodos = async (req, res) => {
  try {
    const filters = {};

    // Parse query parameters
    if (req.query.completed !== undefined) {
      filters.completed = req.query.completed === 'true';
    }

    if (req.query.priority) {
      filters.priority = req.query.priority;
    }

    const todos = await Todo.findAll(filters);

    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    console.error('Error in getAllTodos:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos',
      message: error.message,
    });
  }
};

/**
 * Get a single todo by ID
 */
const getTodoById = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error('Error in getTodoById:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todo',
      message: error.message,
    });
  }
};

/**
 * Create a new todo
 */
const createTodo = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const todo = await Todo.create(req.body);

    res.status(201).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error('Error in createTodo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
      message: error.message,
    });
  }
};

/**
 * Update a todo
 */
const updateTodo = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { id } = req.params;
    const todo = await Todo.update(id, req.body);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
      });
    }

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error('Error in updateTodo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
      message: error.message,
    });
  }
};

/**
 * Delete a todo
 */
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.delete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    console.error('Error in deleteTodo:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
      message: error.message,
    });
  }
};

/**
 * Get todo statistics
 */
const getTodoStats = async (req, res) => {
  try {
    const stats = await Todo.getStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Error in getTodoStats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics',
      message: error.message,
    });
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats,
};
