import NoteCard from "./NoteCard";

const NoteList = ({ notes, deleteNote }) => {
    return (
        <div className="note-list">
            {notes.length === 0 ? (
                <p className="empty">No notes yet. Add your first note 🚀</p>
            ) : (
                notes.map(note => (
                    <NoteCard
                        key={note.id}
                        note={note}
                        deleteNote={deleteNote}
                    />
                ))
            )}
        </div>
    );
};

export default NoteList;
