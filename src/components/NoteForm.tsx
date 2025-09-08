import { SaveFilled } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import type { Note } from "../Note";
type NoteFormProps = {
  onSave: (content: string) => void;
  editingNote: Note | null;
};
export default function NoteForm({ onSave, editingNote }: NoteFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingNote) {
      setContent(editingNote.content);
      setError("");
    } else {
      setContent("");
    }
  }, [editingNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("Nội dung ghi chú không được bỏ trống");
      return;
    }
    onSave(content);
    setContent("");
    setError("");
  };
  return (
    <>
      <div>
        <form onSubmit={handleSubmit} className="note-form">
          <div className="note-form-header">
            <h2>STICKY NOTE</h2>
            <button type="submit" className="save-btn">
              <SaveFilled />
            </button>
          </div>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} style={{ width: "380px" }}></textarea>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </>
  );
}
