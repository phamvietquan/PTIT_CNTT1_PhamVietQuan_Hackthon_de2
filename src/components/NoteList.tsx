import type { Note } from "../Note";
import NoteItem from "./NoteItem";
type NoteListProps = {
  notes: Note[];
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
};
export default function NoteList({ notes, onDelete, onEdit }: NoteListProps) {
  return (
    <>
      <div className="note-list">
        {notes.map((note) => (
            <NoteItem
              key={note.id}
              content={note.content}
              onDelete={() => onDelete(note.id)}
              onEdit={() => onEdit(note)}
            />
        ))}
      </div>
    </>
  );
}
