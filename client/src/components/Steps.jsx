import { useEffect, useRef, useState } from 'react';

export default function Steps({ steps }) {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate steps one by one with delay
            steps.forEach((_, index) => {
              setTimeout(() => {
                setVisibleSteps((prev) => [...prev, index]);
              }, index * 200);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [steps]);

  return (
    <div className="steps-container" ref={sectionRef}>
      {steps.map((step, index) => (
        <div
          key={index}
          className={`step ${visibleSteps.includes(index) ? 'visible' : ''}`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          <div className="step-number">{step.number}</div>
          <div className="step-icon">{step.icon}</div>
          <div className="step-content">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
