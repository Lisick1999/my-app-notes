import { Stack, Button, ScrollArea } from '@mantine/core';
import { useNotes } from '../context/NotesContext';
import SearchBox from './SearchBox.tsx';
import ListItem from './ListItem.tsx';

export default function Sidebar() {
	const { notes, addNote } = useNotes();

	return (
		<Stack p="md" style={{ height: '100vh', borderRight: '1px solid #ddd' }}>
			<SearchBox />
			<Button onClick={() => addNote('Новая заметка', '')}>+ Новая заметка</Button>
			<ScrollArea>
				{notes.map((note) => (
					<ListItem key={note.id} note={note} />
				))}
			</ScrollArea>
		</Stack>
	);
}
