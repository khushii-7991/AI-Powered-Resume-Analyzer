import express from 'express';

import { protect } from '../middleware/authMiddleware.js';

import { uploadResume } from '../middleware/uploadMiddleware.js';

import {
    handleResumeUpload
} from '../controllers/resumeController.js';

const router = express.Router();

router.post(
    '/upload',
    protect,
    uploadResume,
    handleResumeUpload
);

export default router;