import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { NotesProvider } from './context/NotesContext';
import App from './App';
import '@mantine/core/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<MantineProvider>
			<NotesProvider>
				<BrowserRouter>
					<App />
				</BrowserRouter>
			</NotesProvider>
		</MantineProvider>
	</React.StrictMode>,
);
