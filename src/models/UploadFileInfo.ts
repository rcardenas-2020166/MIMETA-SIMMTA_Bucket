export interface UploadedFileInfo {
    originalName: string;
    fileName: string;
    folder: string;
    size: number;
    mimeType: string;
    url: string;
}

export interface MulterFile {
    fieldname: string;
    originalname: string;
    encoding: string;
    mimetype: string;
    size: number;
    destination: string;
    filename: string;
    path: string;
}