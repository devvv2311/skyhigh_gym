import Trainer from "../models/Trainer.js";
import { syncExcelExport } from "../utils/excelExport.js";

const defaultTrainers = [
  {
    name: "Maya Scott",
    expertise: "Strength & Conditioning",
    image:
      "https://images.unsplash.com/photo-1609899464724-16d8f2ff51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Noah Reed",
    expertise: "Functional Fitness",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ava Brooks",
    expertise: "Mobility & Fat Loss",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
];

export async function ensureDefaultTrainers() {
  let createdAny = false;

  for (const trainer of defaultTrainers) {
    const existingTrainer = await Trainer.findOne({ name: trainer.name });

    if (!existingTrainer) {
      await Trainer.create(trainer);
      createdAny = true;
    }
  }

  if (createdAny) {
    await syncExcelExport();
    console.log("Default trainers seeded.");
  }
}
