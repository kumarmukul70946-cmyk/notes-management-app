import { useState } from "react";

const NoteForm = ({ addNote }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    addNote({
      id: Date.now(),
      title,
      desc,
      date: new Date().toLocaleDateString()
    });

    setTitle("");
    setDesc("");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Add Note</h2>

      <input
        type="text"
        placeholder="📝 Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="✍️ Description (optional)"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>

      <button type="submit">Add Note</button>
    </form>
  );
};

export default NoteForm;
