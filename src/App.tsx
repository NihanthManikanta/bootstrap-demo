import { useState } from 'react'

// Inlined Button component from HCL React/src/components/Button.tsx
interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, variant = 'primary', onClick }) => {
  const baseClasses = 'btn btn-lg w-100 mt-auto';
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    danger: 'btn-danger'
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant as keyof typeof variantClasses]}`} onClick={onClick}>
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
  return (
    <div className="card h-100 shadow-sm" style={{width: '18rem'}}>
      {image && <img src={image} className="card-img-top" alt={title} style={{height: '200px', objectFit: 'cover'}} />}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text flex-grow-1">{description}</p>
        <Button label="Learn More" variant="primary" />
      </div>
    </div>
  );
};

// Inlined Header from HCL React/src/Header.tsx
const Header: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="container-fluid">
        <a className="navbar-brand fw-bold fs-4" href="#">
          HCL Solutions
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

// Inlined Footer from HCL React/src/Footer.tsx
const Footer: React.FC = () => {
  return (
    <footer className="text-white shadow-sm mt-5" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="container-fluid p-5">
        <div className="row">
          <div className="col-lg-6 col-md-12 mb-4 mb-md-0">
            <h5 className="text-uppercase fw-bold mb-3">HCL Solutions</h5>
            <p>
              Your trusted partner for innovative business solutions. We deliver quality, reliability, and excellence in everything we do.
            </p>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">Home</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-white text-decoration-none">Services</a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">Contact</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase fw-bold mb-3">Contact Info</h5>
            <p className="mb-2">Email: info@hclsolutions.com</p>
            <p className="mb-0">&copy; 2024 HCL Solutions. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [count, setCount] = useState(0)

  const handleIncrement = () => setCount((count) => count + 1)
  const handleReset = () => setCount(0)

  const cards = [
    {
      title: 'Quality Service',
      description: 'We provide premium quality solutions tailored to meet your business needs and exceed your expectations.',
      image: '/assets/react.svg'
    },
    {
      title: 'Expert Team',
      description: 'Our experienced professionals are dedicated to delivering excellence in every project we undertake.',
      image: '/assets/vite.svg'
    }
  ]

  return (
    <div className="min-vh-100 bg-gradient d-flex flex-column" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <Header />
      <div className="container-fluid py-5 flex-grow-1">
        {/* Hero Section */}
        <div className="row mb-5 justify-content-center">
          <div className="col-lg-8 text-center text-white">
            <h1 className="display-3 fw-bold mb-4">Welcome to HCL Solutions</h1>
            <p className="lead fs-5 mb-4">Delivering innovative business solutions for your success</p>
            <button className="btn btn-light btn-lg px-5 fw-semibold">Get Started</button>
          </div>
        </div>

        {/* Services Section */}
        <div className="row g-4 justify-content-center mb-5">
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
        
        {/* Contact Section */}
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card bg-white shadow-lg border-0 rounded-4">
              <div className="card-body p-5 text-center">
                <h3 className="card-title mb-4 text-primary fw-bold">Get in Touch</h3>
                <p className="text-muted mb-4">Have questions? We'd love to hear from you. Contact us anytime.</p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <button 
                    className="btn btn-primary btn-lg px-4"
                  >
                    Email Us
                  </button>
                  <button 
                    className="btn btn-outline-primary btn-lg px-4"
                  >
                    Call Us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default App

