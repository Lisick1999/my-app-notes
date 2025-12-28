import Dexie, { type EntityTable } from 'dexie';

export interface Note {
	id?: number;
	title: string;
	content: string;
	updatedAt: Date;
}

class NotesDB extends Dexie {
	notes!: EntityTable<Note, 'id'>;

	constructor() {
		super('NotesDB');

		this.version(1).stores({
			notes: '++id, title',
		});

		this.notes = this.table('notes');
	}
}

export const db = new NotesDB();
