import React from 'react';
import VehicleCard from '../components/VehicleCard';
import sampleCars from '../data/sampleCars';
import './Home.css';

const Home = () => {
    return (
        <div>
            <div className="hero" style={{background:'#1a1a2e',padding:'48px 0',display:'flex',alignItems:'center',justifyContent:'space-between',position:'relative'}}>
                <div style={{flex:'1',padding:'0 48px'}}>
                    <h1 style={{color:'#fff',fontSize:'2.8rem',fontWeight:'700',marginBottom:'18px'}}>Self Drive Car Rental in Chennai</h1>
                    <p style={{color:'#fff',fontSize:'1.2rem',marginBottom:'12px'}}>Get 30% Off For Booking Over 5 Days!!</p>
                </div>
                <div style={{flex:'1',display:'flex',justifyContent:'center',alignItems:'center'}}>
                    <img src={sampleCars[0].imageUrl} alt="Car" style={{width:'340px',height:'180px',objectFit:'cover',borderRadius:'18px',boxShadow:'0 4px 24px rgba(58,134,255,0.10)'}} />
                </div>
                {/* Removed instant booking form/details as requested */}
            </div>
            <section className="showcase">
                <h2>Our Fleet</h2>
                <div className="vehicle-list">
                    {sampleCars.map(car => (
                        <VehicleCard key={car.id} vehicle={car} />
                    ))}
                </div>
            </section>

            <section className="features-section">
                <h2>Why Choose Us?</h2>
                <ul className="features-list">
                    <li>Wide selection of luxury, economy, and family cars</li>
                    <li>Instant online booking and confirmation</li>
                    <li>Transparent pricing with no hidden fees</li>
                    <li>24/7 customer support</li>
                    <li>Strict hygiene and safety standards</li>
                </ul>
            </section>

            <section className="benefits-section">
                <h2>Benefits of Our Service</h2>
                <div className="benefits-list">
                    <div className="benefit-card">
                        <h3>Easy Booking</h3>
                        <p>Book your car in just a few clicks with our user-friendly platform.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>Flexible Rentals</h3>
                        <p>Choose from daily, weekly, or monthly rental options to suit your needs.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>Trusted by Customers</h3>
                        <p>Thousands of happy customers have rated us 5 stars for our service and reliability.</p>
                    </div>
                </div>
            </section>

            <section className="testimonials-section">
                <h2>What Our Customers Say</h2>
                <div className="testimonials-list">
                    <div className="testimonial-card">
                        <p>“Booking was so easy and the car was spotless. Highly recommend!”</p>
                        <span>- Priya S.</span>
                    </div>
                    <div className="testimonial-card">
                        <p>“Great prices, great cars, and amazing support. Will book again!”</p>
                        <span>- Rahul M.</span>
                    </div>
                    <div className="testimonial-card">
                        <p>“The best rental experience I’ve ever had!”</p>
                        <span>- Anjali K.</span>
                    </div>
                </div>
            </section>

            <section className="booking-cta">
                <h2>Ready to Ride?</h2>
                <p>Choose your car and book instantly with our seamless process.</p>
                <button className="cta-btn">Start Booking</button>
            </section>

            <section className="map-section">
                <h2 style={{textAlign:'center',margin:'32px 0 16px 0',color:'#3a86ff'}}>Our Location</h2>
                <div style={{display:'flex',justifyContent:'center',marginBottom:'48px'}}>
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537363155047!3d-37.81627974202195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f1f1f1%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                        width="600"
                        height="350"
                        style={{border:'0',borderRadius:'18px',boxShadow:'0 4px 24px rgba(58,134,255,0.10)'}}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </section>
        </div>
    );
};

export default Home;