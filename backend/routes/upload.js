import express from 'express';
import multer from 'multer';
import { uploadExcel } from '../controllers/uploadController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.post('/', authMiddleware, upload.single('file'), uploadExcel);

export default router;
