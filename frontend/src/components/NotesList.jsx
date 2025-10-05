import React, { useEffect, useState } from 'react';
import API from '../api';
import NoteForm from './NoteForm';

export default function NotesList() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchNotes = async () => {
    try { const res = await API.get('/notes'); setNotes(res.data); } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchNotes(); }, []);

  const onDelete = async (id) => {
    if (!confirm('Delete note?')) return;
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  return (
    <div>
      <h2>Your Notes</h2>
      <NoteForm editNote={editing} onSaved={() => { setEditing(null); fetchNotes(); }} />
      <ul>
        {notes.map(n => (
          <li key={n._id}>
            <h3>{n.title}</h3>
            <p>{n.content}</p>
            <button onClick={() => setEditing(n)}>Edit</button>
            <button onClick={() => onDelete(n._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
