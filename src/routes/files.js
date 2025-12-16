const express = require("express");
const fs = require("fs");
const path = require("path");
const upload = require("../middleware/multer");
const router = express.Router();

const uploadDir = path.resolve(process.env.UPLOAD_DIR || "./uploads");

router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  // You would add DB entry here (metadata: originalname, mimetype, size, owner, etc.)
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({
    id: req.file.filename,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    url: fileUrl,
  });
});

// List files (basic)
router.get("/", (req, res) => {
  const files = fs.readdirSync(uploadDir).map((f) => {
    const p = path.join(uploadDir, f);
    const stat = fs.statSync(p);
    return {
      id: f,
      name: f,
      size: stat.size,
      modifiedAt: stat.mtime,
      url: `/uploads/${f}`,
    };
  });
  res.json(files);
});

// Download/view file
router.get("/:id", (req, res) => {
  const id = req.params.id;
  const p = path.join(uploadDir, id);
  if (!fs.existsSync(p)) return res.status(404).json({ error: "File not found" });
  res.sendFile(path.resolve(p));
});

module.exports = router;