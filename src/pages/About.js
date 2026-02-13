
import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <h1>About Us</h1>
            <div className="about-quote-section">
                <blockquote>
                    <span className="about-quote">“Where every journey begins with comfort, style, and trust.”</span>
                    <br />
                    <span className="about-quote-sub">Drive your dreams with us – premium cars, premium service.</span>
                </blockquote>
            </div>
            <section>
                <h2>Who We Are</h2>
                <p><b>Rent a Car</b> is your trusted partner for premium car rentals, offering a seamless and modern experience for every journey. Established in 2021, we are passionate about making travel easy, affordable, and enjoyable for everyone.</p>
            </section>
            <section>
                <h2>Our Mission</h2>
                <p>To deliver reliable, high-quality vehicles and exceptional service, ensuring every customer enjoys a safe and memorable ride.</p>
            </section>
            <section>
                <h2>Why Choose Us?</h2>
                <p>• Wide range of vehicles for every need and budget</p>
                <p>• 24/7 customer support</p>
                <p>• Easy online booking and instant confirmation</p>
                <p>• Transparent pricing, no hidden fees</p>
                <p>• Strict hygiene and safety standards</p>
            </section>
            <section>
                <h2>Meet Our Team</h2>
                <p>Our dedicated professionals are here to help you every step of the way. We believe in integrity, transparency, and a customer-first approach.</p>
            </section>
            <section>
                <h2>What Our Customers Say</h2>
                <p><i>“The best rental experience I’ve ever had! The car was spotless and the process was so easy.”</i> – Priya S.</p>
                <p><i>“Great selection, great prices, and amazing support. Highly recommend!”</i> – Rahul M.</p>
            </section>
            <section>
                <h2>Contact Us</h2>
                <p>Have questions or need help? Reach out any time:</p>
                <p>Email: <a href="mailto:support@rentacar.com" style={{color:'#3a86ff'}}>support@rentacar.com</a></p>
                <p>Phone: <a href="tel:1234567890" style={{color:'#3a86ff'}}>(123) 456-7890</a></p>
            </section>
        </div>
    );
};

export default About;