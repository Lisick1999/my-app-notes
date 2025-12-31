import { TextInput } from '@mantine/core';
import {useNotes} from "../hooks/useNotes.ts";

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
