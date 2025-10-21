import { Request, Response } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { UploadedFileInfo } from "../models/UploadFileInfo";

const UPLOADS_DIR = path.join(process.env.HOME || "", "storage/uploads");

type MulterRequest = Request & {
  file?: {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    destination: string;
    filename: string;
    path: string;
    size: number;
  };
};

export const uploadFile = (req: Request, res: Response) => {
  if (!req.file)
    return res.status(400).json({ message: "No se envió ningún archivo" });

  const folder = req.body.folder || "default";
  const fileInfo: UploadedFileInfo = {
    originalName: req.file.originalname,
    fileName: req.file.filename,
    folder: folder,
    size: req.file.size,
    mimeType: req.file.mimetype,
    url: `/files/${folder}/${req.file.filename}`,
  };
  return res.json({
    success: true,
    message: "Archivo subido correctamente",
    data: fileInfo,
  });
};

export const listFiles = (req: Request, res: Response) => {
  const folder = req.params.folder || "default";
  const folderPath = path.join(UPLOADS_DIR, folder);

  if (!fs.existsSync(folderPath)) {
    return res.status(404).json({ error: "Carpeta no encontrada" });
  }

  const files = fs.readdirSync(folderPath);
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const urls = files.map((file) => ({
    name: file,
    url: `${baseUrl}/api/v1/files/${folder}/${file}`,
  }));

  return res.json({
    success: true,
    folder,
    files: urls,
  });
};
