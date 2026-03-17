import React from 'react';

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

export default Button;

