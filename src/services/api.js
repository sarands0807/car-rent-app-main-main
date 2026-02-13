// Update booking status
export const updateBooking = async (bookingId, updatedData) => {
    try {
        const response = await axios.put(`${API_URL}/bookings/${bookingId}`, updatedData);
        return response.data;
    } catch (error) {
        throw new Error('Error updating booking: ' + error.message);
    }
};
import axios from 'axios';

const API_URL = 'http://localhost:3001'; // Match json-server base URL

// Function to fetch all available vehicles
export const fetchVehicles = async () => {
    try {
        const response = await axios.get(`${API_URL}/vehicles`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching vehicles: ' + error.message);
    }
};

// Admin function to get all vehicles
export const getVehicles = async () => {
    try {
        const response = await axios.get(`${API_URL}/vehicles`);
        return response.data || [];
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        return [];
    }
};

// Function to fetch a specific vehicle by ID
export const fetchVehicleById = async (vehicleId) => {
    try {
        const response = await axios.get(`${API_URL}/vehicles/${vehicleId}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching vehicle: ' + error.message);
    }
};

// Function to create a new booking
export const createBooking = async (bookingData) => {
    try {
        const response = await axios.post(`${API_URL}/bookings`, bookingData);
        return response.data;
    } catch (error) {
        throw new Error('Error creating booking: ' + error.message);
    }
};

// Function to fetch all bookings for a user
export const fetchUserBookings = async (userId) => {
    try {
        const response = await axios.get(`${API_URL}/users/${userId}/bookings`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching user bookings: ' + error.message);
    }
};

// Admin function to get all bookings
export const getBookings = async () => {
    try {
        const response = await axios.get(`${API_URL}/bookings`);
        return response.data || [];
    } catch (error) {
        console.error('Error fetching bookings:', error);
        return [];
    }
};

// Admin function to get all users
export const getUsers = async () => {
    try {
        const response = await axios.get(`${API_URL}/users`);
        return response.data || [];
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
};