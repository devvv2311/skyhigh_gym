import { useEffect, useRef, useState } from "react";
import "./StatsBar.css";

function StatsItem({ item, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      return undefined;
    }

    const duration = 1800;
    const startTime = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(item.value * eased));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    window.requestAnimationFrame(tick);
  }, [item.value, start]);

  return (
    <div className="stats-item">
      <p className="stats-value">
        {count}
        {item.suffix}
      </p>
      <p className="stats-label">{item.label}</p>
    </div>
  );
}

function StatsBar({ items }) {
  const barRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const node = barRef.current;

    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={barRef} className="page-container stats-bar card">
      {items.map((item) => (
        <StatsItem key={item.label} item={item} start={startCount} />
      ))}
    </section>
  );
}

export default StatsBar;

