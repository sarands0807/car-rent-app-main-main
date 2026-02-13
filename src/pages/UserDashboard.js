import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { getBookings } from '../services/api';
import VehicleCard from '../components/VehicleCard';
import sampleCars from '../data/sampleCars';

const UserDashboard = () => {
  const history = useHistory();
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

  // Statistics
  // Only show confirmed bookings
  const confirmedBookings = userBookings.filter(b => b.status === 'confirmed');
  const totalBookings = confirmedBookings.length;
  const totalVehicles = sampleCars.length;
  const recentBookings = confirmedBookings.slice(-3).reverse();
  const featuredVehicles = sampleCars.slice(0, 3);

  return (
    <div className="user-dashboard">
      <h1>User Dashboard</h1>
      {/* Welcome message */}
      <div style={{ textAlign: 'center', margin: '18px 0', fontSize: '1.2rem', color: '#3a86ff', fontWeight: 600 }}>
        {user && user.username ? `Welcome ${user.username}!` : 'Welcome!'}
      </div>

      {/* Quick Links */}
      <nav>
        <ul style={{
          display: 'flex',
          gap: '16px',
          listStyle: 'none',
          padding: 0,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '32px',
        }}>
          <li>
            <button onClick={() => history.push('/booking-details')} style={{padding:'10px 24px',fontSize:'16px',background:'#3a86ff',color:'#fff',border:'none',borderRadius:'6px'}}>Booking Status</button>
          </li>
          <li>
            <button onClick={() => history.push('/vehicles')} style={{padding:'10px 24px',fontSize:'16px',background:'#ffbe0b',color:'#222',border:'none',borderRadius:'6px'}}>Browse Vehicles</button>
          </li>
        </ul>
      </nav>

      {/* Statistics */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', margin: '32px 0' }}>
        <div style={{ background: '#f1f1f1', padding: '18px 32px', borderRadius: '12px', boxShadow: '0 2px 8px #0001', minWidth: '160px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#3a86ff' }}>{totalBookings}</div>
          <div style={{ fontSize: '1rem', color: '#333' }}>My Bookings</div>
        </div>
        <div style={{ background: '#f1f1f1', padding: '18px 32px', borderRadius: '12px', boxShadow: '0 2px 8px #0001', minWidth: '160px', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: '#ffbe0b' }}>{totalVehicles}</div>
          <div style={{ fontSize: '1rem', color: '#333' }}>Available Vehicles</div>
        </div>
      </div>

      {/* Featured Vehicles */}
      <div style={{ margin: '32px 0' }}>
        <h2 style={{ textAlign: 'center', color: '#3a86ff', fontSize: '1.3rem' }}>Featured Vehicles</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '16px' }}>
          {featuredVehicles.map(vehicle => (
            <div key={vehicle.id} style={{ background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px #0001', padding: '12px', minWidth: '220px', textAlign: 'center' }}>
              <img src={vehicle.imageUrl} alt={vehicle.brand + ' ' + vehicle.model} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
              <div style={{ fontWeight: 600, margin: '8px 0 4px 0' }}>{vehicle.brand} {vehicle.model}</div>
              <div style={{ color: '#555', fontSize: '0.95rem' }}>{vehicle.year} • {vehicle.transmission || 'Auto'}</div>
              <div style={{ color: '#3a86ff', fontWeight: 500, marginTop: '4px' }}>${vehicle.pricePerDay}/day</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      <div style={{ margin: '32px 0' }}>
        <h2 style={{ textAlign: 'center', color: '#3a86ff', fontSize: '1.3rem' }}>Recent Bookings</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '16px' }}>
          {recentBookings.length === 0 ? (
            <div style={{ color: '#888', fontSize: '1rem' }}>No recent bookings.</div>
          ) : (
            recentBookings.map(booking => {
              const vehicle = sampleCars.find(v => v.id === booking.vehicleId || v.id === Number(booking.vehicleId));
              return (
                <div key={booking.id} style={{ background: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px #0001', padding: '12px', minWidth: '220px', textAlign: 'center' }}>
                  <div style={{ fontWeight: 600, marginBottom: '6px' }}>{vehicle ? `${vehicle.brand} ${vehicle.model}` : booking.vehicleId}</div>
                  <div style={{ color: '#555', fontSize: '0.95rem' }}>From: {booking.startDate} <br/>To: {booking.endDate}</div>
                  <div style={{ color: '#3a86ff', fontWeight: 500, marginTop: '4px' }}>Status: {booking.status}</div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
