import { Router } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { uploadFile, listFiles } from "../controllers/upload.controller";

const router = Router();

const UPLOADS_DIR = path.join(process.env.HOME || "", "storage/uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = req.body.folder || "default";
    const folderPath = path.join(UPLOADS_DIR, folder);

    fs.mkdirSync(folderPath, { recursive: true });

    cb(null, folderPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${randomUUID()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.post("/", upload.single("file"), uploadFile);

router.get("/:folder", listFiles);

export default router;
