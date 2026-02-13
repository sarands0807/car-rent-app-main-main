import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import vehicleService from '../services/vehicleService';
import BookingForm from '../components/BookingForm';

const VehicleDetail = () => {
    const { id } = useParams();
    const [vehicle, setVehicle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchVehicle = async () => {
            try {
                const fetchedVehicle = await vehicleService.getVehicleById(id);
                setVehicle(fetchedVehicle);
            } catch (err) {
                setError('Error fetching vehicle details');
            } finally {
                setLoading(false);
            }
        };

        fetchVehicle();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="vehicle-detail">
            <h1>{vehicle.brand} {vehicle.model}</h1>
            <img src={vehicle.imageUrl} alt={`${vehicle.brand} ${vehicle.model}`} />
            <p>Year: {vehicle.year}</p>
            <p>License Plate: {vehicle.licensePlate}</p>
            <p>Availability: {vehicle.availabilityStatus ? 'Available' : 'Not Available'}</p>
            <BookingForm vehicleId={vehicle.id} />
        </div>
    );
};

export default VehicleDetail;