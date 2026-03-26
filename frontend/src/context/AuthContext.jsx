import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

const AuthContext = createContext();

const parseJwt = (token) => {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            const savedUser = localStorage.getItem('user');
            if (savedUser && token) {
                const decoded = parseJwt(token);
                // Check if token is expired (JWT exp is in seconds)
                if (decoded && decoded.exp * 1000 > Date.now()) {
                    setUser(JSON.parse(savedUser));
                } else {
                    logout();
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await apiClient.post('/auth/login', { email, password });
            const { accessToken, tokenType } = response.data;
            const fullToken = accessToken; // Backend returns raw token

            localStorage.setItem('token', fullToken);
            setToken(fullToken);

            const decoded = parseJwt(fullToken);
            // Derive email and role from JWT claims (standard Spring Security JWT)
            const userObj = {
                email: decoded?.sub || email,
                role: decoded?.roles?.[0] || 'ROLE_USER'
            };

            localStorage.setItem('user', JSON.stringify(userObj));
            setUser(userObj);

            return { success: true, role: userObj.role };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    const value = {
        user,
        token,
        loading,
        login,
        logout,
        isAdmin: user?.role === 'ROLE_ADMIN' || user?.role === 'ADMIN',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
