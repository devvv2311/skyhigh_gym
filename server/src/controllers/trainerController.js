import fs from "fs";
import path from "path";
import Trainer from "../models/Trainer.js";
import { syncExcelExport } from "../utils/excelExport.js";

function buildTrainerImagePath(file) {
  if (!file?.filename) {
    return "";
  }

  return `/uploads/trainers/${file.filename}`;
}

function deleteUploadedImage(imagePath) {
  if (!imagePath?.startsWith("/uploads/trainers/")) {
    return;
  }

  const absolutePath = path.resolve(process.cwd(), imagePath.slice(1));

  if (fs.existsSync(absolutePath)) {
    fs.unlinkSync(absolutePath);
  }
}

export async function getTrainers(request, response) {
  try {
    const trainers = await Trainer.find().sort({ createdAt: -1 });
    response.json(trainers);
  } catch (error) {
    response.status(500).json({ message: "Could not fetch trainers." });
  }
}

export async function createTrainer(request, response) {
  try {
    const { name, expertise } = request.body;
    const image = buildTrainerImagePath(request.file);

    if (!name || !expertise || !image) {
      return response.status(400).json({ message: "Please send valid trainer data." });
    }

    const trainer = await Trainer.create({ name, expertise, image });
    await syncExcelExport();
    response.status(201).json(trainer);
  } catch (error) {
    response.status(500).json({ message: "Could not create trainer." });
  }
}

export async function updateTrainer(request, response) {
  try {
    const { id } = request.params;
    const { name, expertise } = request.body;
    const trainer = await Trainer.findById(id);

    if (!trainer) {
      if (request.file) {
        deleteUploadedImage(buildTrainerImagePath(request.file));
      }

      return response.status(404).json({ message: "Trainer not found." });
    }

    if (!name || !expertise) {
      if (request.file) {
        deleteUploadedImage(buildTrainerImagePath(request.file));
      }

      return response.status(400).json({ message: "Please send valid trainer data." });
    }

    const nextImage = request.file ? buildTrainerImagePath(request.file) : trainer.image;

    if (!nextImage) {
      return response.status(400).json({ message: "Trainer image is required." });
    }

    const previousImage = trainer.image;
    trainer.name = name;
    trainer.expertise = expertise;
    trainer.image = nextImage;
    await trainer.save();

    if (request.file && previousImage !== nextImage) {
      deleteUploadedImage(previousImage);
    }

    await syncExcelExport();
    response.json(trainer);
  } catch (error) {
    if (request.file) {
      deleteUploadedImage(buildTrainerImagePath(request.file));
    }

    response.status(500).json({ message: "Could not update trainer." });
  }
}

export async function deleteTrainer(request, response) {
  try {
    const { id } = request.params;
    const deletedTrainer = await Trainer.findByIdAndDelete(id);

    if (!deletedTrainer) {
      return response.status(404).json({ message: "Trainer not found." });
    }

    deleteUploadedImage(deletedTrainer.image);
    await syncExcelExport();
    response.json({ message: "Trainer deleted successfully." });
  } catch (error) {
    response.status(500).json({ message: "Could not delete trainer." });
  }
}
