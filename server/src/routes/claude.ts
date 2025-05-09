import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { handleClaudeRequest } from '../controllers/claudeController';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// POST /claude - Generate Mermaid diagram from Java files
router.post('/', upload.array('files'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    // TODO: Validate input, call Claude controller, return result
    handleClaudeRequest(req, res, next);
  } catch (err) {
    next(err);
  }
});

export default router;
