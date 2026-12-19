import { Link } from 'react-router-dom';

export default function HorizontalScroll({ items }) {
  return (
    <div className="horizontal-scroll-container">
      <div className="horizontal-scroll">
        {items.map((item, index) => (
          <Link 
            key={index} 
            to={item.link} 
            className="mini-card"
          >
            {item.badge && (
              <span className="new-badge">{item.badge}</span>
            )}
            <div className="mini-card-preview">
              {item.preview}
            </div>
            <div className="mini-card-content">
              <span className="mini-card-icon">{item.icon}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="mini-card-meta">
                <span className="algorithm-count">{item.algorithmCount} algorithms</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
