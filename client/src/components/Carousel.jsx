import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Carousel({ items, autoplay = true, interval = 5000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayRef = useRef(null);

  // Auto-rotation logic
  useEffect(() => {
    if (!autoplay || isHovered) return;

    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [autoplay, interval, isHovered, items.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  // Touch/swipe support for mobile
  const touchStartRef = useRef(null);

  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStartRef.current - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartRef.current = null;
  };

  return (
    <div 
      className="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Carousel Track */}
      <div className="carousel-track">
        <div 
          className="carousel-slides"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item, index) => (
            <div key={index} className="carousel-slide">
              <div className="carousel-content">
                <div className="carousel-preview">
                  {item.preview}
                </div>
                <div className="carousel-info">
                  <span className="carousel-icon">{item.icon}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="carousel-meta">
                    <span className="complexity-badge">{item.complexity}</span>
                    <span className="difficulty-badge difficulty-{item.difficulty.toLowerCase()}">
                      {item.difficulty}
                    </span>
                  </div>
                  <Link to={item.link} className="btn btn-primary carousel-cta">
                    Try it now →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        className="carousel-arrow carousel-arrow-left" 
        onClick={goToPrevious}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button 
        className="carousel-arrow carousel-arrow-right" 
        onClick={goToNext}
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Navigation Dots */}
      <div className="carousel-dots">
        {items.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
