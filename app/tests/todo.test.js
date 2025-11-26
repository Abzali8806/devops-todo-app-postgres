const request = require('supertest');
const app = require('../src/index');

describe('Todo API Endpoints', () => {
  let createdTodoId;

  // Test health endpoint
  describe('GET /health', () => {
    it('should return health status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  // Test root endpoint
  describe('GET /', () => {
    it('should return API info', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toContain('DevOps Todo API');
    });
  });

  // Test creating a todo
  describe('POST /api/todos', () => {
    it('should create a new todo', async () => {
      const todoData = {
        title: 'Test Todo',
        description: 'This is a test todo',
        priority: 'high',
      };

      const res = await request(app)
        .post('/api/todos')
        .send(todoData);

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.title).toBe(todoData.title);

      createdTodoId = res.body.data.id;
    });

    it('should fail without title', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ description: 'No title' });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  // Test getting all todos
  describe('GET /api/todos', () => {
    it('should get all todos', async () => {
      const res = await request(app).get('/api/todos');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should filter by completed status', async () => {
      const res = await request(app).get('/api/todos?completed=false');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  // Test getting a single todo
  describe('GET /api/todos/:id', () => {
    it('should get todo by id', async () => {
      const res = await request(app).get(`/api/todos/${createdTodoId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(createdTodoId);
    });

    it('should return 404 for non-existent todo', async () => {
      const res = await request(app).get('/api/todos/999999');
      expect(res.statusCode).toBe(404);
    });
  });

  // Test updating a todo
  describe('PUT /api/todos/:id', () => {
    it('should update a todo', async () => {
      const updateData = {
        title: 'Updated Test Todo',
        completed: true,
      };

      const res = await request(app)
        .put(`/api/todos/${createdTodoId}`)
        .send(updateData);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe(updateData.title);
      expect(res.body.data.completed).toBe(true);
    });
  });

  // Test getting statistics
  describe('GET /api/todos/stats', () => {
    it('should get todo statistics', async () => {
      const res = await request(app).get('/api/todos/stats');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('total');
      expect(res.body.data).toHaveProperty('completed');
      expect(res.body.data).toHaveProperty('pending');
    });
  });

  // Test deleting a todo
  describe('DELETE /api/todos/:id', () => {
    it('should delete a todo', async () => {
      const res = await request(app).delete(`/api/todos/${createdTodoId}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 when deleting non-existent todo', async () => {
      const res = await request(app).delete('/api/todos/999999');
      expect(res.statusCode).toBe(404);
    });
  });
});
