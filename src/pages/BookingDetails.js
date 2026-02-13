import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { getBookings } from '../services/api';
import './BookingDetails.css';
import sampleCars from '../data/sampleCars';

const BookingDetails = () => {
  const { user } = useAuth();
  const [userBookings, setUserBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (user && user.id) {
        const allBookings = await getBookings();
        const filtered = allBookings.filter(b => b.userId === user.id || b.userId === user.userId);
        setUserBookings(filtered);
      }
    };
    fetchBookings();
  }, [user]);

  if (!user) {
    return <div>Please log in to view your booking status.</div>;
  }

  return (
    <div className="booking-details-container">
      <h1>My Booked Status</h1>
      <div className="booking-details-list horizontal-list">
        {userBookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          userBookings.map(booking => {
            const vehicle = sampleCars.find(v => v.id === booking.vehicleId);
            return (
              <div key={booking.id} className="booking-details-card">
                <p><strong>Booking ID:</strong> {booking.bookingId || booking.id}</p>
                <p><strong>Vehicle:</strong> {vehicle ? `${vehicle.brand} ${vehicle.model}` : booking.vehicleId}</p>
                <p><strong>Start Date:</strong> {booking.startDate}</p>
                <p><strong>End Date:</strong> {booking.endDate}</p>
                <p><strong>Status:</strong> <span className="status-text">{booking.status}</span></p>
                <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
                <p><strong>Created At:</strong> {booking.createdAt}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BookingDetails;
