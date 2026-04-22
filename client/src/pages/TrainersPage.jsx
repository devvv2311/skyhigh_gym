import { useEffect, useState } from "react";
import SectionIntro from "../components/SectionIntro";
import TrainerCard from "../components/TrainerCard";
import { api } from "../utils/api";
import { fallbackTrainers } from "../data/siteData";
import "./TrainersPage.css";

function TrainersPage() {
  const [trainers, setTrainers] = useState(fallbackTrainers);

  useEffect(() => {
    const loadTrainers = async () => {
      try {
        const data = await api.get("/trainers");

        if (data.length) {
          setTrainers(data);
        }
      } catch (error) {
        console.error("Could not fetch trainers.", error);
      }
    };

    loadTrainers();
  }, []);

  return (
    <section className="page-section page-container">
      <SectionIntro
        eyebrow="Trainers"
        title="A coaching team that turns good intentions into a weekly routine."
        description="Every trainer card uses the shared reveal system and hover treatment for a cleaner, premium feel."
      />

      <div className="trainers-page-grid">
        {trainers.map((trainer, index) => (
          <TrainerCard key={trainer._id || trainer.name} trainer={trainer} index={index} />
        ))}
      </div>
    </section>
  );
}

export default TrainersPage;

