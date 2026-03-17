import React from 'react'
import reactSvg from './assets/react.svg'
import viteSvg from './assets/vite.svg'

// Inlined Button component from HCL React/src/components/Button.tsx
interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, variant = 'primary', onClick }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const baseClasses = 'btn btn-lg w-100 mt-auto fw-semibold rounded-3';
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    danger: 'btn-danger'
  };

  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]}`} 
      onClick={onClick}
      style={{
        transition: 'all 0.3s ease',
        letterSpacing: '0.5px',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 8px 16px rgba(0,0,0,0.2)' : 'none'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {label}
    </button>
  );
};

// Inlined Card component from HCL React/src/components/Card.tsx (uses Button above)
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

function App() {
  const cards = [
    {
      title: 'Card One',
      description: 'This is a simple Bootstrap card component with beautiful styling and hover effects.',
      image: reactSvg
    },
    {
      title: 'Card Two',
      description: 'Bootstrap makes it easy to create responsive and modern card layouts for any project.',
      image: viteSvg
    }
  ]

  return (
    <div className="min-vh-100 bg-white d-flex flex-column justify-content-center align-items-center" style={{background: '#ffffff', padding: '40px 20px'}}>
      <div className="container">
        <div className="row g-4 justify-content-center">
          {cards.map((card, index) => (
            <div key={index} className="col-lg-5">
              <Card 
                title={card.title} 
                description={card.description} 
                image={card.image} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App

