import axios from 'axios';

const API_URL = 'http://localhost:3001'; // json-server base

// Fetch all vehicles
const fetchVehicles = async () => {
    try {
        const response = await axios.get(`${API_URL}/vehicles`);
        return response.data;
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        throw error;
    }
};

// Fetch a vehicle by ID
const fetchVehicleById = async (vehicleId) => {
    try {
        const response = await axios.get(`${API_URL}/vehicles/${vehicleId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching vehicle by ID:', error);
        throw error;
    }
};

// Add a new vehicle
const addVehicle = async (vehicleData) => {
    try {
        const response = await axios.post(`${API_URL}/vehicles`, vehicleData);
        return response.data;
    } catch (error) {
        console.error('Error adding vehicle:', error);
        throw error;
    }
};

// Update an existing vehicle
const updateVehicle = async (vehicleId, vehicleData) => {
    try {
        const response = await axios.put(`${API_URL}/vehicles/${vehicleId}`, vehicleData);
        return response.data;
    } catch (error) {
        console.error('Error updating vehicle:', error);
        throw error;
    }
};

// Delete a vehicle
const deleteVehicle = async (vehicleId) => {
    try {
        const response = await axios.delete(`${API_URL}/vehicles/${vehicleId}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting vehicle:', error);
        throw error;
    }
};

// Get available vehicles (filter by availabilityStatus)
const getAvailableVehicles = async () => {
    const all = await fetchVehicles();
    return all.filter((v) => v.availabilityStatus !== false);
};

export default {
    fetchVehicles,
    fetchVehicleById,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    getAvailableVehicles,
};