const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse"); // ✅ FIX

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const data = await pdfParse(req.file.buffer);

    res.json({
      text: data.text,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "PDF parse failed" });
  }
});

module.exports = router;