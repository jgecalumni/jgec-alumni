import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'photo-' + uniqueSuffix + path.extname(file.originalname).toLowerCase());
    }
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.pdf'];
    const ext = path.extname(file.originalname).toLowerCase();
    const isAllowedMime =
        file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf';

    if (allowedExts.includes(ext) && isAllowedMime) {
        cb(null, true);
    } else {
        cb(new Error("Only image files (.jpg, .jpeg, .png, .webp, .svg, .gif) and PDF files (.pdf) are allowed!"));
    }
};

export const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB
    }
});
