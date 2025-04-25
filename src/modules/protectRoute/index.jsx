import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Login from '../../component/login';

const ProtectedRoute = ({ element }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [token, setToken] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            if (token) {
                try {
                    const response = await axios.post('https://xn--73-6kchf2awx.xn--p1ai/api/api.php', {
                        type: 'checkSession',
                        token: token,
                    });
                    if (response.data.success) {
                        setIsAuthenticated(true);
                    } else {
                        setIsAuthenticated(false);
                        navigate('/login');
                    }
                } catch (error) {
                    console.error('Error checking session:', error);
                    setIsAuthenticated(false);
                    navigate('/login');
                }
            }
        };

        checkSession();
    }, [token, navigate]);

    const handleLogin = async (username, password) => {
        try {
            
            const response = await axios.post('https://xn--73-6kchf2awx.xn--p1ai/api/api.php', {
                type: 'loginIn',
                login: username,
                password: password,
            });
            
            if (response.data.success) {
                setToken(response.data.token);
                setIsAuthenticated(true);
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.error('Error logging in:', error);
            return false;
        }
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return element;
};

export default ProtectedRoute;
