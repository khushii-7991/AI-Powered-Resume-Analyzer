import express from 'express';

import {
    createPractice,
    getPractices,
    updatePractice,
    deletePractice
} from '../controllers/practiceController.js';

const router = express.Router();

router.post('/', createPractice);
router.get('/', getPractices);
router.patch('/:id', updatePractice);
router.delete('/:id', deletePractice);

export default router;