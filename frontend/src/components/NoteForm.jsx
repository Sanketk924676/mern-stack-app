import React, { useState, useEffect } from 'react';
import API from '../api';

export default function NoteForm({ editNote, onSaved }) {
  const [form, setForm] = useState({ title: '', content: '' });

  useEffect(() => { if (editNote) setForm({ title: editNote.title, content: editNote.content }); }, [editNote]);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editNote) {
        await API.put(`/notes/${editNote._id}`, form);
      } else {
        await API.post('/notes', form);
      }
      setForm({ title: '', content: '' });
      onSaved();
    } catch (err) { alert('Save failed'); }
  };

  return (
    <form onSubmit={onSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
      <textarea name="content" placeholder="Content" value={form.content} onChange={onChange} />
      <button type="submit">{editNote ? 'Update' : 'Create'}</button>
    </form>
  );
}
