import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const token = localStorage.getItem('authToken');
		setIsAuthenticated(!!token);
	}, []);

	const login = (username: string, password: string) => {
		if (username === 'user' && password === 'pass') {
			localStorage.setItem('authToken', 'fake-token');
			setIsAuthenticated(true);
			return true;
		}
		return false;
	};

	const logout = () => {
		localStorage.removeItem('authToken');
		setIsAuthenticated(false);
		navigate('/login');
	};
	return { isAuthenticated, login, logout };
};
