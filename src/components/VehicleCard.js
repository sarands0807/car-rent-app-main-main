import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import './VehicleCard.css'; // Assuming you will create a CSS file for styling
import useAuth from '../hooks/useAuth';
import { createBooking } from '../services/api';

const VehicleCard = ({ vehicle }) => {
    const { user, isAuthenticated } = useAuth();
    const history = useHistory();
    const [loading, setLoading] = useState(false);

    const handleBook = async () => {
        if (!isAuthenticated()) {
            history.push('/login');
            return;
        }

        if (vehicle.availabilityStatus === false) {
            alert('This vehicle is not available for booking.');
            return;
        }

        setLoading(true);
        try {
            const startDate = new Date().toISOString().slice(0, 10);
            const endDate = startDate; // default 1-day booking
            const totalPrice = vehicle.pricePerDay || 0;

            // Generate a unique numeric id and a display bookingId
            const id = Date.now();
            const bookingId = 'BKG-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            const bookingPayload = {
                id, // for db.json
                bookingId, // for display/reference
                userId: user && (user.id || user.userId),
                vehicleId: vehicle.id,
                startDate,
                endDate,
                status: 'pending', // Set as pending for admin approval
                totalPrice,
                createdAt: new Date().toISOString(),
            };

            await createBooking(bookingPayload);
            alert('Booking request sent! Await admin confirmation.');
            history.push('/user-dashboard');
        } catch (err) {
            console.error('Booking error:', err);
            alert('Failed to create booking');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="vehicle-card">
            <img src={vehicle.imageUrl} alt={vehicle.model} className="vehicle-image" />
            <h3 className="vehicle-title">{vehicle.brand} {vehicle.model}</h3>
            <p className="vehicle-year">Year: {vehicle.year}</p>
            <p className="vehicle-license">License Plate: {vehicle.licensePlate}</p>
            <p className="vehicle-price">Price: ${vehicle.pricePerDay} per day</p>
            <button className="book-button" onClick={handleBook} disabled={loading || vehicle.availabilityStatus === false}>
                {vehicle.availabilityStatus === false ? 'Unavailable' : loading ? 'Booking...' : 'Book Now'}
            </button>
        </div>
    );
};

export default VehicleCard;