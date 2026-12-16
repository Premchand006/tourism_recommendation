const multer = require('multer');
const path = require('path');

const ALLOWED = /jpeg|jpg|png|gif|webp/;

// Files are kept in memory and saved to MongoDB by the route (see models/Image.js).
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const okExt = ALLOWED.test(path.extname(file.originalname).toLowerCase());
    const okMime = ALLOWED.test(file.mimetype);
    if (okExt && okMime) return cb(null, true);
    const err = new Error('Only JPG, PNG, GIF or WebP images are allowed.');
    err.status = 400;
    cb(err);
  },
});

module.exports = upload;
