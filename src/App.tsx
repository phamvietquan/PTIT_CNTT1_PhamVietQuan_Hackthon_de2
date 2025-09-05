import { useEffect, useState } from "react";
import "./App.css";
import type { Note } from "./Note";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem("notes");
    if (stored) {
      setNotes(JSON.parse(stored));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  const handleSaveNote = (content: string) => {
    if (editingNote) {
      setNotes((prev) => prev.map((note) => (note.id === editingNote.id ? { ...note, content } : note)));
      setEditingNote(null);
    } else {
      const newNode: Note = {
        id: notes.length + 1,
        content,
      };
      setNotes((prev) => [...prev, newNode]);
    }
  };
  const handleDelete = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };
  const handleEdit = (note: Note) => {
    setEditingNote(note);
  };
  return (
    <>
      <div className="app-container">
        <NoteForm onSave={handleSaveNote} editingNote={editingNote} />
        <NoteList notes={notes} onDelete={handleDelete} onEdit={handleEdit} />
      </div>
    </>
  );
}

export default App;
