import React from 'react';
import Button from './Button';

interface CardProps {
  title: string;
  description: string;
  image?: string;
}

const Card: React.FC<CardProps> = ({ title, description, image }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      className="card h-100 shadow-lg border-0 rounded-4 overflow-hidden" 
      style={{
        width: '100%',
        transform: isHovered ? 'translateY(-10px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
        boxShadow: isHovered ? '0 20px 40px rgba(0,0,0,0.15)' : '0 10px 25px rgba(0,0,0,0.1)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {image && (
        <img 
          src={image} 
          className="card-img-top" 
          alt={title} 
          style={{
            height: '250px', 
            objectFit: 'cover',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100)'
          }} 
        />
      )}
      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title mb-3 text-primary fw-bold">{title}</h5>
        <p className="card-text flex-grow-1 text-muted">{description}</p>
        <Button label="Learn More" variant="primary" />
      </div>
    </div>
  );
};

export default Card;

