const request = require('supertest');
const app = require('../src/index.js'); // Adjust the path if necessary

describe('PromptWiz API Endpoints', () => {
  it('should return 200 OK for the root endpoint', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
  });

  // Add more tests as needed
});
