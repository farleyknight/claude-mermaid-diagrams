import { Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

// Load Claude API credentials from environment variables
export const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;
export const CLAUDE_API_URL = process.env.CLAUDE_API_URL;

// Placeholder for Claude LLM integration
import axios from 'axios';
import { buildPrompt } from '../utils/promptBuilder';

export async function handleClaudeRequest(req: Request, res: Response) {
  try {
    // 1. Validate uploaded files
    const files = req.files as Express.Multer.File[];
    if (!files || !Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded.' });
    }

    // 2. Read file buffers to string
    const javaFiles = files.map((file) => ({
      filename: file.originalname,
      content: file.buffer.toString('utf-8'),
    }));

    // 3. Build prompt
    const userInstructions = req.body.instructions || undefined;
    const prompt = buildPrompt(javaFiles, userInstructions);

    // 4. Call Claude API
    if (!CLAUDE_API_KEY || !CLAUDE_API_URL) {
      return res.status(500).json({ error: 'Claude API credentials not configured.' });
    }

    const payload = {
      prompt,
      max_tokens: 2048,
      temperature: 0.2,
      // model: 'claude-3-opus-20240229', // Uncomment and adjust for your Claude API
    };

    let apiResponse;
    try {
      apiResponse = await axios.post(CLAUDE_API_URL, payload, {
        headers: {
          'Authorization': `Bearer ${CLAUDE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 60000,
      });
    } catch (err: unknown) {
      if (typeof err === 'object' && err !== null) {
        const e = err as { response?: { status?: number; data?: { error?: string } }; code?: string; message?: string };
        if (e.response && e.response.status === 401) {
          return res.status(401).json({ error: 'Claude API authentication failed.' });
        }
        if (e.code === 'ENOTFOUND' || e.code === 'ECONNREFUSED' || e.code === 'ECONNABORTED') {
          return res.status(503).json({ error: 'Network error: Unable to reach Claude API.' });
        }
        // Claude API returned error
        return res.status(502).json({ error: e.response?.data?.error || 'Claude API error.' });
      }
      return res.status(502).json({ error: 'Claude API error.' });
    }

    // 5. Parse Claude API response
    const diagram = apiResponse?.data?.diagram || apiResponse?.data?.completion || apiResponse?.data?.result || apiResponse?.data;
    if (!diagram || typeof diagram !== 'string') {
      return res.status(502).json({ error: 'Claude API did not return a valid diagram.' });
    }
    res.json({ diagram });
  } catch (err: unknown) {
    if (err instanceof Error) {
      const e = err as { response?: { status?: number; data?: { error?: string } }; code?: string; message?: string };
      if (e.response && e.response.status === 401) {
        return res.status(401).json({ error: 'Claude API authentication failed.' });
      }
      if (e.code === 'ENOTFOUND' || e.code === 'ECONNREFUSED' || e.code === 'ECONNABORTED') {
        return res.status(503).json({ error: 'Network error: Unable to reach Claude API.' });
      }
      // Fallback for unexpected errors
      return res.status(500).json({ error: 'Internal server error', details: e.message });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
}
