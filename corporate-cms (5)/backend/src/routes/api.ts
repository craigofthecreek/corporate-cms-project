import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { login, logout, refresh } from '../controllers/auth.js';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/users.js';
import { getBlogs, getBlogBySlugOrId, createBlog, updateBlog, deleteBlog } from '../controllers/blogs.js';
import { getServices, getServiceBySlugOrId, createService, updateService, deleteService } from '../controllers/services.js';
import { getCareers, getCareerBySlugOrId, createCareer, updateCareer, deleteCareer } from '../controllers/careers.js';
import { getAnalytics } from '../controllers/analytics.js';
import { requireAuth, requireAdmin, requireContentManager } from '../middlewares/auth.js';

const router = Router();

// Configure Multer for Image Uploads
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)){
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req: any, file: any, cb: any) => {
    cb(null, uploadDir);
  },
  filename: (req: any, file: any, cb: any) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req: any, file: any, cb: any) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only images are allowed.'), false);
  }
};

const upload = multer({ 
  storage, 
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB Limit
});

// ---------------------------------------------------------------------------
// AUTHENTICATION
// ---------------------------------------------------------------------------
router.post('/auth/login', login);
router.post('/auth/logout', logout);
router.post('/auth/refresh', refresh);

// ---------------------------------------------------------------------------
// ANALYTICS
// ---------------------------------------------------------------------------
router.get('/analytics', requireAuth, getAnalytics);

// ---------------------------------------------------------------------------
// USER MANAGEMENT (Admins only)
// ---------------------------------------------------------------------------
router.get('/users', requireAuth, requireAdmin, getUsers);
router.get('/users/:id', requireAuth, requireAdmin, getUserById);
router.post('/users', requireAuth, requireAdmin, createUser);
router.put('/users/:id', requireAuth, requireAdmin, updateUser);
router.delete('/users/:id', requireAuth, requireAdmin, deleteUser);

// ---------------------------------------------------------------------------
// BLOGS CRUD (Public reads, authenticated admin/editor writes)
// ---------------------------------------------------------------------------
router.get('/posts', getBlogs);
router.get('/posts/:idOrSlug', getBlogBySlugOrId);
router.post('/posts', requireAuth, requireContentManager, createBlog);
router.put('/posts/:id', requireAuth, requireContentManager, updateBlog);
router.delete('/posts/:id', requireAuth, requireContentManager, deleteBlog);

// ---------------------------------------------------------------------------
// SERVICES CRUD (Public reads, authenticated admin/editor writes)
// ---------------------------------------------------------------------------
router.get('/services', getServices);
router.get('/services/:idOrSlug', getServiceBySlugOrId);
router.post('/services', requireAuth, requireContentManager, createService);
router.put('/services/:id', requireAuth, requireContentManager, updateService);
router.delete('/services/:id', requireAuth, requireContentManager, deleteService);

// ---------------------------------------------------------------------------
// CAREERS CRUD (Public reads, authenticated admin/editor writes)
// ---------------------------------------------------------------------------
router.get('/careers', getCareers);
router.get('/careers/:idOrSlug', getCareerBySlugOrId);
router.post('/careers', requireAuth, requireContentManager, createCareer);
router.put('/careers/:id', requireAuth, requireContentManager, updateCareer);
router.delete('/careers/:id', requireAuth, requireContentManager, deleteCareer);

// ---------------------------------------------------------------------------
// IMAGE UPLOAD (Authenticated admin/editor only)
// ---------------------------------------------------------------------------
router.post('/upload', requireAuth, requireContentManager, upload.single('image'), (req: any, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    return res.status(201).json({ 
      success: true, 
      imageUrl,
      filename: req.file.filename,
    });
  } catch (error) {
    console.error('Upload endpoint error:', error);
    return res.status(500).json({ error: 'Failed to process image upload.' });
  }
});

export default router;
