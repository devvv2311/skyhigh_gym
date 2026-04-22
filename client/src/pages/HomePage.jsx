import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import StatsBar from "../components/StatsBar";
import WhyUsSection from "../components/WhyUsSection";
import SectionIntro from "../components/SectionIntro";
import PlanCard from "../components/PlanCard";
import TrainerCard from "../components/TrainerCard";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import useReveal from "../hooks/useReveal";
import { api } from "../utils/api";
import { fallbackPlans, fallbackTrainers, stats, testimonials, whyUsItems } from "../data/siteData";
import "./HomePage.css";

function HomePage() {
  const [plans, setPlans] = useState(fallbackPlans);
  const [trainers, setTrainers] = useState(fallbackTrainers);
  const { ref, isVisible } = useReveal();

  useEffect(() => {
    const loadContent = async () => {
      try {
        const [plansData, trainersData] = await Promise.all([
          api.get("/plans"),
          api.get("/trainers"),
        ]);

        if (plansData.length) {
          setPlans(plansData);
        }

        if (trainersData.length) {
          setTrainers(trainersData);
        }
      } catch (error) {
        console.error("Could not load homepage content.", error);
      }
    };

    loadContent();
  }, []);

  return (
    <div className="home-page">
      <HeroSection />
      <StatsBar items={stats} />
      <WhyUsSection items={whyUsItems} />

      <section className="page-section page-container">
        <SectionIntro
          eyebrow="Membership Preview"
          title="Plans that stay clean, premium, and easy to compare."
          description="Three focused choices for beginners, regulars, and people who want deeper coaching support."
        />

        <div className="three-grid">
          {plans.slice(0, 3).map((plan, index) => (
            <PlanCard key={plan._id || plan.name} plan={plan} index={index} />
          ))}
        </div>

        <div className="section-link-row">
          <Link to="/plans" className="text-link">
            View all plans
          </Link>
        </div>
      </section>

      <section className="page-section page-container">
        <SectionIntro
          eyebrow="Trainers"
          title="Expert coaching that keeps progress realistic and sustainable."
          description="A focused team that helps members build confidence, form, and consistency."
        />

        <div className="three-grid">
          {trainers.slice(0, 3).map((trainer, index) => (
            <TrainerCard key={trainer._id || trainer.name} trainer={trainer} index={index} />
          ))}
        </div>
      </section>

      <TestimonialsCarousel items={testimonials} />

      <section
        ref={ref}
        className={`page-section page-container reveal-up ${isVisible ? "reveal-visible" : ""}`}
      >
        <div className="home-cta card">
          <div>
            <p className="section-eyebrow">Ready To Begin</p>
            <h2 className="section-title">Build your membership or ask the AI advisor for a smart starting point.</h2>
          </div>
          <div className="home-cta-actions">
            <Link to="/customize" className="primary-button">
              Customize Plan
            </Link>
            <Link to="/ai-advisor" className="secondary-button">
              Open AI Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

