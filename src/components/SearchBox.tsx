import { TextInput } from '@mantine/core';
import { useNotes } from '../context/NotesContext';

export default function SearchBox() {
	const { searchQuery, setSearchQuery } = useNotes();

	return (
		<TextInput
			placeholder="Поиск..."
			value={searchQuery}
			onChange={(e) => setSearchQuery(e.target.value)}
		/>
	);
}
