import { useState } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
    const [notes, setNotes] = useState([]);

    const addNote = (note) => {
        setNotes([note, ...notes]);
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    return (
        <>
            <Header />
            <div className="container">
                <NoteForm addNote={addNote} />
                <NoteList notes={notes} deleteNote={deleteNote} />
            </div>
        </>
    );
}

export default App;
