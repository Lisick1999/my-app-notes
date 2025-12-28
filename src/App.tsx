import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth.ts';
import LoginPage from './pages/LoginPage.tsx';
import NotesPage from './pages/NotesPage.tsx';

function App() {
	const { isAuthenticated } = useAuth();

	return (
		<Routes>
			<Route path="/login" element={<LoginPage />} />
			<Route
				path="/"
				element={isAuthenticated ? <NotesPage /> : <Navigate to="/login" />}
			/>
		</Routes>
	);
}

export default App;
