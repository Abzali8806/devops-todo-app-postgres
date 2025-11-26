const { query } = require('../config/database');

class Todo {
  /**
   * Get all todos with optional filtering
   * @param {Object} filters - Optional filters (completed, priority)
   * @returns {Array} Array of todos
   */
  static async findAll(filters = {}) {
    let sql = 'SELECT * FROM todos WHERE 1=1';
    const params = [];
    let paramCount = 1;

    // Filter by completion status
    if (filters.completed !== undefined) {
      sql += ` AND completed = $${paramCount}`;
      params.push(filters.completed);
      paramCount++;
    }

    // Filter by priority
    if (filters.priority) {
      sql += ` AND priority = $${paramCount}`;
      params.push(filters.priority);
      paramCount++;
    }

    sql += ' ORDER BY created_at DESC';

    const result = await query(sql, params);
    return result.rows;
  }

  /**
   * Get a single todo by ID
   * @param {Number} id - Todo ID
   * @returns {Object|null} Todo object or null
   */
  static async findById(id) {
    const sql = 'SELECT * FROM todos WHERE id = $1';
    const result = await query(sql, [id]);
    return result.rows[0] || null;
  }

  /**
   * Create a new todo
   * @param {Object} todoData - Todo data
   * @returns {Object} Created todo
   */
  static async create(todoData) {
    const { title, description, priority, due_date } = todoData;

    const sql = `
      INSERT INTO todos (title, description, priority, due_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    const result = await query(sql, [
      title,
      description || null,
      priority || 'medium',
      due_date || null,
    ]);

    return result.rows[0];
  }

  /**
   * Update a todo
   * @param {Number} id - Todo ID
   * @param {Object} todoData - Updated todo data
   * @returns {Object|null} Updated todo or null
   */
  static async update(id, todoData) {
    const { title, description, completed, priority, due_date } = todoData;

    // Build dynamic update query
    const updates = [];
    const params = [];
    let paramCount = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramCount}`);
      params.push(title);
      paramCount++;
    }

    if (description !== undefined) {
      updates.push(`description = $${paramCount}`);
      params.push(description);
      paramCount++;
    }

    if (completed !== undefined) {
      updates.push(`completed = $${paramCount}`);
      params.push(completed);
      paramCount++;
    }

    if (priority !== undefined) {
      updates.push(`priority = $${paramCount}`);
      params.push(priority);
      paramCount++;
    }

    if (due_date !== undefined) {
      updates.push(`due_date = $${paramCount}`);
      params.push(due_date);
      paramCount++;
    }

    if (updates.length === 0) {
      return null;
    }

    params.push(id);
    const sql = `
      UPDATE todos
      SET ${updates.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await query(sql, params);
    return result.rows[0] || null;
  }

  /**
   * Delete a todo
   * @param {Number} id - Todo ID
   * @returns {Boolean} True if deleted, false otherwise
   */
  static async delete(id) {
    const sql = 'DELETE FROM todos WHERE id = $1 RETURNING id';
    const result = await query(sql, [id]);
    return result.rowCount > 0;
  }

  /**
   * Get statistics about todos
   * @returns {Object} Statistics object
   */
  static async getStats() {
    const sql = `
      SELECT
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE completed = true) as completed,
        COUNT(*) FILTER (WHERE completed = false) as pending,
        COUNT(*) FILTER (WHERE priority = 'high') as high_priority,
        COUNT(*) FILTER (WHERE priority = 'medium') as medium_priority,
        COUNT(*) FILTER (WHERE priority = 'low') as low_priority
      FROM todos
    `;

    const result = await query(sql);
    return result.rows[0];
  }
}

module.exports = Todo;
