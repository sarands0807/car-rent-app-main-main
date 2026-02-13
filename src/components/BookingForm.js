import React, { useState } from 'react';

const BookingForm = ({ vehicle, onSubmit }) => {
    const [pickupDate, setPickupDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const bookingData = {
            vehicleId: vehicle.id,
            pickupDate,
            returnDate,
            userName,
            userEmail,
        };
        onSubmit(bookingData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Book {vehicle.brand} {vehicle.model}</h2>
            <div>
                <label>Pickup Date:</label>
                <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Return Date:</label>
                <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Your Name:</label>
                <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Your Email:</label>
                <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Book Now</button>
        </form>
    );
};

export default BookingForm;