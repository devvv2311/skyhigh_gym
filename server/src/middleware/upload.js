import fs from "fs";
import path from "path";
import multer from "multer";

const trainerUploadDirectory = path.resolve(process.cwd(), "uploads", "trainers");

if (!fs.existsSync(trainerUploadDirectory)) {
  fs.mkdirSync(trainerUploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (request, file, callback) => {
    callback(null, trainerUploadDirectory);
  },
  filename: (request, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase() || ".jpg";
    const sanitizedBaseName = (path.basename(file.originalname, extension) || "trainer")
      .replace(/[^a-z0-9]/gi, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();

    callback(null, `${Date.now()}-${sanitizedBaseName}${extension}`);
  },
});

function fileFilter(request, file, callback) {
  if (file.mimetype?.startsWith("image/")) {
    callback(null, true);
    return;
  }

  callback(new Error("Only image uploads are allowed."));
}

export const uploadTrainerImage = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
}).single("image");
