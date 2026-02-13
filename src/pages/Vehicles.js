import React, { useEffect, useState } from 'react';
import VehicleCard from '../components/VehicleCard';
import vehicleService from '../services/vehicleService';
import './Vehicles.css';

const Vehicles = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const data = await vehicleService.getAvailableVehicles();
                setVehicles(data);
            } catch (err) {
                setError('Failed to load vehicles');
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, []);

    if (loading) {
        return <div>Loading vehicles...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="vehicles-container">
            <h1>Available Vehicles</h1>
            <div className="vehicles-list-horizontal">
                {vehicles.map(vehicle => (
                    <VehicleCard key={vehicle.Car_ID || vehicle.id} vehicle={vehicle} />
                ))}
            </div>
        </div>
    );
};

export default Vehicles;