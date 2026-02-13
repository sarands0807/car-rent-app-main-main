
import React from 'react';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-root">
      <main>
        <div className="landing-hero">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRITR1Y53o0dH3tDbIZ6SXgYDKyQub9BDxRbQ&s"
            alt="Car Rental Logo"
            className="landing-logo"
          />
          <h1 className="landing-title">Welcome to Zoomcar Style Rentals</h1>
          <p className="landing-subtitle">Self Drive Car Rentals - Easy, Affordable, Reliable</p>
        </div>
        <div className="landing-cars-row landing-cars-row-top">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaUscjfDF2ns5cfUtd09SGfxt71d6FIuN26g48wdbZEDlciVolNqGWl1th1Iob4a-WGyJI94ikxKpI353yWwhFEdCshULs6NMP7Yi4Tzw1&s=10"
            alt="Car 1"
            className="landing-car-img"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpZbLxxkfSiN8_i6JGI_9ijzooP2A6KDyZGA&s"
            alt="Car 2"
            className="landing-car-img"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQalK2nILxX_459nEWQZIhzEL7kB7AKbYNf4A&s"
            alt="Car 3"
            className="landing-car-img"
          />
        </div>
        <div className="landing-cars-row landing-cars-row-bottom">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW4Xf92Skp2dZdVo2UcYBfT3W9Xk8RCbkmwQ&s"
            alt="Car 4"
            className="landing-car-img"
          />
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL_RM7YuhGdvngt61HnpiU0wXU-1ui52Dc8g&s"
            alt="Car 5"
            className="landing-car-img"
          />
        </div>
      </main>

    </div>
  );
};

export default LandingPage;
