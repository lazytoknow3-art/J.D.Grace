import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..', '..');

// Ensure upload directories exist
const productsDir = path.join(rootDir, 'public', 'uploads', 'products');
const modelsDir = path.join(rootDir, 'public', 'uploads', 'models');

fs.mkdirSync(productsDir, { recursive: true });
fs.mkdirSync(modelsDir, { recursive: true });

// Storage for product images
const imageStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, productsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

// Storage for 3D model files
const modelStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, modelsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  },
});

// File filter for images
const imageFilter = (_req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, and WebP images are allowed'), false);
  }
};

// File filter for 3D models
const modelFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.glb', '.usdz'].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only .glb and .usdz files are allowed'), false);
  }
};

// Upload configs
export const uploadImages = multer({
  storage: imageStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB per file
}).array('images', 8);

export const uploadModel = multer({
  storage: modelStorage,
  fileFilter: modelFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB per file
}).fields([
  { name: 'glbFile', maxCount: 1 },
  { name: 'usdzFile', maxCount: 1 },
]);
