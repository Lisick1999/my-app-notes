import { Button, Grid } from '@mantine/core';
import Sidebar from '../components/Sidebar.tsx';
import Workspace from '../components/Workspace.tsx';
import { useAuth } from '../hooks/useAuth.ts';

export default function NotesPage() {
	const { logout } = useAuth();

	return (
		<div>
			<Button
				onClick={logout}
				variant="outline"
				style={{ position: 'absolute', bottom: 10, right: 10 }}
			>
				Выйти
			</Button>
			<Grid>
				<Grid.Col span={3}>
					<Sidebar />
				</Grid.Col>
				<Grid.Col span={9}>
					<Workspace />
				</Grid.Col>
			</Grid>
		</div>
	);
}
