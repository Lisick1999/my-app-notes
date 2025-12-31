import { Text, Group } from '@mantine/core';
import type { Note } from '../db.ts';
import {useNotes} from "../hooks/useNotes.ts";

interface ListItemProps {
	note: Note;
}

export default function ListItem({ note }: ListItemProps) {
	const { setCurrentNote } = useNotes();

	return (
		<Group
			p="xs"
			onClick={() => setCurrentNote(note)}
			style={{ cursor: 'pointer', borderBottom: '1px solid #eee' }}
		>
			<Text fw={500}>{note.title}</Text>
			<Text size="sm" c="dimmed">
				{new Date(note.updatedAt).toLocaleDateString()}
			</Text>
		</Group>
	);
}
