import React, {
	createContext,
	useState,
	useContext,
	type ReactNode,
	useEffect,
} from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Note } from '../db';

interface NotesContextType {
	notes: Note[];
	currentNote: Note | null;
	draftNote: Note | null;
	setCurrentNote: (note: Note | null) => void;
	startEditing: (note: Note) => void;
	updateDraft: (updates: Partial<Note>) => void;
	saveDraft: () => Promise<void>;
	addNote: (title: string, content?: string) => Promise<void>;
	deleteNote: (id: number) => Promise<void>;
	searchQuery: string;
	setSearchQuery: (query: string) => void;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [currentNote, setCurrentNote] = useState<Note | null>(null);
	const [draftNote, setDraftNote] = useState<Note | null>(null);
	const [searchQuery, setSearchQuery] = useState('');

	const notes =
		useLiveQuery(async () => {
			if (!searchQuery.trim()) {
				return await db.notes.toArray();
			}

			const lowerQuery = searchQuery.toLowerCase();
			return await db.notes
				.filter(
					(note) =>
						note.title.toLowerCase().includes(lowerQuery) ||
						note.content.toLowerCase().includes(lowerQuery),
				)
				.toArray();
		}, [searchQuery]) || [];

	const startEditing = (note: Note) => {
		setDraftNote({ ...note });
	};

	const updateDraft = (updates: Partial<Note>) => {
		if (draftNote) {
			setDraftNote({ ...draftNote, ...updates, updatedAt: new Date() });
		}
	};

	const saveDraft = async () => {
		if (draftNote && draftNote.id) {
			await db.notes.update(draftNote.id, draftNote);
			setCurrentNote(draftNote);
		}
	};

	const addNote = async (title: string, content: string = '') => {
		const newNote = {
			title: title.trim() || 'Новая заметка',
			content,
			updatedAt: new Date(),
		};
		const id = await db.notes.add(newNote);
		const created = await db.notes.get(id as number);
		if (created) {
			setCurrentNote(created);
			startEditing(created);
		}
	};

	const deleteNote = async (id: number) => {
		await db.notes.delete(id);
		if (currentNote?.id === id) {
			setCurrentNote(null);
			setDraftNote(null);
		}
	};

	useEffect(() => {
		if (currentNote) {
			startEditing(currentNote);
		} else {
			setDraftNote(null);
		}
	}, [currentNote]);

	return (
		<NotesContext.Provider
			value={{
				notes,
				currentNote,
				draftNote,
				setCurrentNote,
				startEditing,
				updateDraft,
				saveDraft,
				addNote,
				deleteNote,
				searchQuery,
				setSearchQuery,
			}}
		>
			{children}
		</NotesContext.Provider>
	);
};

export const useNotes = () => {
	const context = useContext(NotesContext);
	if (!context) throw new Error('useNotes необходимо использовать внутри NotesProvider');
	return context;
};
