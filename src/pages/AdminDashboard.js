import React, { useEffect, useState } from 'react';
import { getVehicles, getBookings, getUsers } from '../services/api';
import VehicleCard from '../components/VehicleCard';
import BookingCard from '../components/BookingCard';
import UserCard from '../components/UserCard';
import './AdminDashboard.css';
import { useHistory } from 'react-router-dom';

const AdminDashboard = () => {
    const [vehicles, setVehicles] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const history = useHistory();

    useEffect(() => {
        const fetchData = async () => {
            const vehicleData = await getVehicles();
            const bookingData = await getBookings();
            const userData = await getUsers();
            setVehicles(vehicleData);
            setBookings(bookingData);
            setUsers(userData);
        };

        fetchData();
    }, []);

    return (
        <>
            <div className="admin-dashboard">
                <h1>Admin Dashboard</h1>
                <nav style={{ marginBottom: '24px' }}>
                    <button onClick={() => history.push('/cancellations')} style={{ padding: '10px 20px', fontSize: '16px' }}>
                        View Cancellations
                    </button>
                </nav>
                <div className="dashboard-horizontal-lists">
                    <section>
                        <h2>Manage Vehicles</h2>
                        <div className="vehicle-list horizontal-list">
                            {vehicles.map(vehicle => (
                                <VehicleCard key={vehicle.car_id} vehicle={vehicle} />
                            ))}
                        </div>
                    </section>
                    <section>
                        <h2>Manage Bookings</h2>
                        <div className="booking-list horizontal-list">
                            {bookings.map(booking => {
                                const handleConfirm = (updated) => {
                                    setBookings(prev => prev.map(b => b.id === updated.id ? updated : b));
                                };
                                return (
                                    <BookingCard
                                        key={booking.booking_id || booking.id}
                                        booking={booking}
                                        onConfirm={booking.status === 'pending' ? handleConfirm : undefined}
                                    />
                                );
                            })}
                        </div>
                    </section>
                    <section>
                        <h2>Manage Users</h2>
                        <div className="user-list horizontal-list">
                            {users.map(user => (
                                <UserCard key={user.user_id} user={user} />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            <div className="dashboard-map-section">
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
            </div>
        </>
    );
};

export default AdminDashboard;