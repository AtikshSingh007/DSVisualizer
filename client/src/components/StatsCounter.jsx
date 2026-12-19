import { useEffect, useRef, useState } from 'react';

export default function StatsCounter({ stats }) {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const counterRef = useRef(null);
  const animationRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
      // Clean up any running animations
      animationRef.current.forEach(id => cancelAnimationFrame(id));
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    stats.forEach((stat, index) => {
      const targetValue = parseFloat(stat.value);
      const duration = 1500; // 1.5 seconds
      const startDelay = index * 150; // Stagger by 150ms
      const startTime = Date.now() + startDelay;

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;

        if (elapsed < 0) {
          animationRef.current[index] = requestAnimationFrame(animate);
          return;
        }

        if (elapsed > duration) {
          setCounts(prev => {
            const newCounts = [...prev];
            newCounts[index] = targetValue;
            return newCounts;
          });
          return;
        }

        const progress = elapsed / duration;
        // Ease-out cubic for smooth deceleration
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = targetValue * easeOutCubic;

        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = currentValue;
          return newCounts;
        });

        animationRef.current[index] = requestAnimationFrame(animate);
      };

      animationRef.current[index] = requestAnimationFrame(animate);
    });

    return () => {
      animationRef.current.forEach(id => cancelAnimationFrame(id));
    };
  }, [isVisible, stats]);

  const formatValue = (value, suffix) => {
    const roundedValue = Math.round(value);
    return `${roundedValue}${suffix}`;
  };

  return (
    <div ref={counterRef} className="stats-counter">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="stat-card"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-value">
            {formatValue(counts[index], stat.suffix || '')}
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
