const request = require('supertest');
const app = require('../index');

describe('BloodCare Server', () => {
  test('GET /api/health returns status and timestamp', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'BloodCare API running');
    expect(response.body).toHaveProperty('timestamp');
    expect(new Date(response.body.timestamp).toString()).not.toBe('Invalid Date');
  });
});
