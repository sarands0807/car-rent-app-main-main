import axios from 'axios';

const API_URL = 'http://localhost:3001'; // json-server base URL

// Register a new user (POST /users)
const register = async (userData) => {
    try {
        // Add default fields for json-server storage
        const payload = {
            username: userData.username,
            email: userData.email,
            password: userData.password,
            phone: userData.phone || '',
            address: userData.address || '',
            role: userData.role || 'user',
            status: userData.status || 'active',
            createdAt: new Date().toISOString(),
        };

        const response = await axios.post(`${API_URL}/users`, payload);
        // store minimal user info locally for demo purposes
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
    } catch (error) {
        console.error('Registration error:', error);
        throw new Error(error.response?.data || 'Registration failed');
    }
};

// Login a user (simple demo: GET /users?email=...&password=...)
const login = async (credentials) => {
    try {
        const { email, password } = credentials;
        const response = await axios.get(
            `${API_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        );
        const users = response.data || [];
        if (users.length === 0) throw new Error('Invalid credentials');
        const user = users[0];
        localStorage.setItem('user', JSON.stringify(user));
        return user;
    } catch (error) {
        console.error('Login error:', error);
        throw new Error(error.response?.data || error.message || 'Login failed');
    }
};

// Logout a user
const logout = () => {
    localStorage.removeItem('user');
};

// Get current user
const getCurrentUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

// Listen for auth state changes (demo via localStorage)
const onAuthStateChanged = (callback) => {
    const user = getCurrentUser();
    callback(user);
    return () => {};
};

// Named export for registerUser (used in Register.js)
const registerUser = register;

export const authService = {
    register,
    login,
    logout,
    getCurrentUser,
    onAuthStateChanged,
    registerUser,
};

export { registerUser };