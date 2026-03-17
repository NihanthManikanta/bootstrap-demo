import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-light text-center text-lg-start mt-auto shadow-sm">
      <div className="container-fluid p-4">
        <div className="row">
          <div className="col-lg-6 col-md-12 mb-4 mb-md-0">
            <h5 className="text-uppercase">HCL React App</h5>
            <p>
              A Vite + React TypeScript application with Bootstrap styling.
            </p>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Links</h5>
            <ul className="list-unstyled mb-0">
              <li>
                <a href="https://vite.dev/" className="text-dark">Vite</a>
              </li>
              <li>
                <a href="https://react.dev/" className="text-dark">React</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase mb-0">Contact</h5>
            <p className="mt-2">&copy; 2024 HCL SRM AP. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

