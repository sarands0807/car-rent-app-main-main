import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const useAuth = () => {
    const { user, login, logout, register } = useContext(AuthContext);

    const isAuthenticated = () => {
        return user !== null;
    };

    return {
        user,
        login,
        logout,
        register,
        isAuthenticated,
    };
};

export default useAuth;