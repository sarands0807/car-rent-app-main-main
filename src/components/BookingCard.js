import React from 'react';

import { updateBooking } from '../services/api';

const BookingCard = ({ booking, onConfirm }) => {
    const handleConfirm = async () => {
        const updated = { ...booking, status: 'confirmed' };
        await updateBooking(updated.id, updated);
        if (onConfirm) onConfirm(updated);
    };
    return (
        <div className="booking-card">
            <h4>Booking #{booking.booking_id || booking.id}</h4>
            <p><strong>User ID:</strong> {booking.user_id || booking.userId}</p>
            <p><strong>Vehicle ID:</strong> {booking.car_id || booking.vehicleId}</p>
            <p><strong>Start Date:</strong> {booking.start_date || booking.startDate}</p>
            <p><strong>End Date:</strong> {booking.end_date || booking.endDate}</p>
            <p><strong>Status:</strong> {booking.status || 'Pending'}</p>
            <p><strong>Total Price:</strong> ${booking.total_price || booking.totalPrice || '0.00'}</p>
            {booking.status === 'pending' && (
                <button style={{marginTop:'10px',background:'#3a86ff',color:'#110202',border:'none',borderRadius:'6px',padding:'8px 18px'}} onClick={handleConfirm}>Confirm</button>
            )}
        </div>
    );
};

export default BookingCard;
