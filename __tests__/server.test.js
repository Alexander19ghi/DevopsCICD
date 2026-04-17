const request = require('supertest');
const app = require('../server');

describe('Health Check Endpoint', () => {
  it('should return 200 and server status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    expect(response.body.status).toBe('OK');
    expect(response.body.message).toBe('Server is running');
  });
});

describe('Items API', () => {
  describe('GET /api/items', () => {
    it('should return all items', async () => {
      const response = await request(app)
        .get('/api/items')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/items/:id', () => {
    it('should return a specific item', async () => {
      const response = await request(app)
        .get('/api/items/1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(1);
    });

    it('should return 400 for invalid ID', async () => {
      const response = await request(app)
        .get('/api/items/invalid')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/items', () => {
    it('should create a new item', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({ name: 'Test Item', description: 'Test Description' })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Test Item');
    });

    it('should return 400 if name is missing', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({ description: 'Test Description' })
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/items/:id', () => {
    it('should update an item', async () => {
      const response = await request(app)
        .put('/api/items/1')
        .send({ name: 'Updated Item' })
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('DELETE /api/items/:id', () => {
    it('should delete an item', async () => {
      const response = await request(app)
        .delete('/api/items/1')
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});

describe('404 Handler', () => {
  it('should return 404 for unknown route', async () => {
    const response = await request(app)
      .get('/api/unknown')
      .expect(404);

    expect(response.body.success).toBe(false);
  });
});
