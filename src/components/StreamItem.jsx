import { useState } from 'react';
import { Check, Pencil, Save, Trash2, X } from 'lucide-react';

export default function StreamItem({ item, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.title);

  function save(event) {
    event.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onEdit(item.id, cleaned);
    setEditing(false);
  }
  function cancel() {
    setDraft(item.title);
    setEditing(false);
  }

  return <li className={`watch-item ${item.completed ? 'is-complete' : ''}`}>
    {editing ? (
      <form className="edit-form" onSubmit={save}>
        <label className="sr-only" htmlFor={`edit-${item.id}`}>Edit title</label>
        <input id={`edit-${item.id}`} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={120} autoFocus required/>
        <button type="submit" className="icon-btn" aria-label={`Save ${item.title}`} title="Save"><Save size={18}/></button>
        <button type="button" className="icon-btn" onClick={cancel} aria-label="Cancel editing" title="Cancel"><X size={18}/></button>
      </form>
    ) : (
      <>
        <button type="button" className={`complete-btn ${item.completed ? 'checked' : ''}`} onClick={() => onToggle(item.id)} aria-label={item.completed ? `Mark ${item.title} as to watch` : `Mark ${item.title} as completed`} aria-pressed={item.completed} title={item.completed ? 'Mark not watched' : 'Mark completed'}><Check size={17}/></button>
        <span className="item-title">{item.title}</span>
        <span className="item-status">{item.completed ? 'Completed' : 'To watch'}</span>
        <button type="button" className="icon-btn" onClick={() => {setDraft(item.title);setEditing(true);}} aria-label={`Edit ${item.title}`} title="Edit"><Pencil size={17}/></button>
        <button type="button" className="icon-btn delete-btn" onClick={() => onDelete(item.id)} aria-label={`Delete ${item.title}`} title="Delete"><Trash2 size={17}/></button>
      </>
    )}
  </li>;
}
