import { useContext } from 'react';
import { NotesContext, type NotesContextType } from '../context/NotesContext'

export const useNotes = (): NotesContextType => {
    const context = useContext(NotesContext);
    if (!context) {
        throw new Error('useNotes должен использоваться внутри NotesProvider');
    }
    return context;
};
