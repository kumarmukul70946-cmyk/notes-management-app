const NoteCard = ({ note, deleteNote }) => {
    return (
        <div className="note-card">
            <h3>{note.title}</h3>
            <p>{note.desc || "No description provided."}</p>

            <div className="note-footer">
                <span>{note.date}</span>
                <button onClick={() => deleteNote(note.id)}>🗑</button>
            </div>
        </div>
    );
};

export default NoteCard;
