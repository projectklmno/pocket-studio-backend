require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const filesRouter = require("./routes/files");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/files", filesRouter);

// static serving (for quick demos)
app.use("/uploads", express.static(path.resolve(process.env.UPLOAD_DIR || "./uploads")));

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`pocket-studio-backend listening on http://localhost:${port}`);
});