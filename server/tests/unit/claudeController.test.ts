import { handleClaudeRequest } from '../../src/controllers/claudeController';
import { Request, Response } from 'express';

describe('handleClaudeRequest', () => {
  it('should respond with 501 Not Implemented', async () => {
    const req = {} as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
    const next = jest.fn();
    await handleClaudeRequest(req, res, next);
    expect(res.status).toHaveBeenCalledWith(501);
    expect(res.json).toHaveBeenCalledWith({ error: 'Not implemented' });
  });
});
