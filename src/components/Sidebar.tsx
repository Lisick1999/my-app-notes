import { Stack, Button, ScrollArea } from '@mantine/core';
import SearchBox from './SearchBox.tsx';
import ListItem from './ListItem.tsx';
import {useNotes} from "../hooks/useNotes.ts";
import type {Note} from "../db.ts";

export default function Sidebar() {
	const { notes, addNote } = useNotes();

	return (
		<Stack p="md" style={{ height: '100vh', borderRight: '1px solid #ddd' }}>
			<SearchBox />
			<Button onClick={() => addNote('Новая заметка', '')}>+ Новая заметка</Button>
			<ScrollArea>
				{notes.map((note: Note) => (
					<ListItem key={note.id} note={note} />
				))}
			</ScrollArea>
		</Stack>
	);
}
