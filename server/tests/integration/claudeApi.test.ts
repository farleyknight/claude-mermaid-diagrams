import request from 'supertest';
import app from '../../src/app';

describe('Claude API Integration', () => {
  it('POST /claude should return 501 Not Implemented', async () => {
    const response = await request(app).post('/claude').send({ files: [] });
    expect(response.status).toBe(501);
    expect(response.body).toEqual({ error: 'Not implemented' });
  });
});
