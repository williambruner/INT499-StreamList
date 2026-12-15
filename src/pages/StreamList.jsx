import { useEffect, useState } from 'react';
import { Film, Sparkles, ListChecks, Trash2, Database } from 'lucide-react';
import StreamForm from '../components/StreamForm.jsx';
import StreamItem from '../components/StreamItem.jsx';

const STORAGE_KEY = 'int499-streamlist-watchlist-v1';

function readSavedWatchlist() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
      .map((item) => ({ id: item.id, title: item.title, completed: Boolean(item.completed) }));
  } catch (error) {
    console.warn('Unable to restore watchlist:', error);
    return [];
  }
}

export default function StreamList() {
  // Week 3: restore once at startup, then persist every add/edit/toggle/delete/clear operation.
  const [items, setItems] = useState(readSavedWatchlist);
  const [filter, setFilter] = useState('all');
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const serialized = JSON.stringify(items);
      // Skip unchanged writes to prevent cross-tab storage event loops.
      if (localStorage.getItem(STORAGE_KEY) !== serialized) {
        localStorage.setItem(STORAGE_KEY, serialized);
      }
      setStorageError(false);
    } catch (error) {
      console.warn('Unable to persist watchlist:', error);
      setStorageError(true);
    }
  }, [items]);

  // AI review improvement: keep open tabs consistent when this browser profile
  // updates its watchlist in another tab. The storage event fires in OTHER tabs.
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY) {
        setItems(readSavedWatchlist());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  function handleAddTitle(title) {
    setItems((current) => [...current, { id: crypto.randomUUID(), title, completed: false }]);
  }
  function handleToggle(id) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, completed: !item.completed } : item));
  }
  function handleEdit(id, newTitle) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, title: newTitle } : item));
  }
  function handleDelete(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }
  const displayed = items.filter((item) => filter === 'all' || (filter === 'completed' ? item.completed : !item.completed));
  const completedCount = items.filter((item) => item.completed).length;

  return (
    <section className="hero">
      <div className="eyebrow"><Sparkles size={15} aria-hidden="true"/> YOUR WATCHLIST, SIMPLIFIED</div>
      <h1>Never forget what you want to <span>watch next.</span></h1>
      <p className="lead">Capture movies and shows you want to see. Organize your list and mark your favorites as watched.</p>
      <div className="form-panel">
        <div className="panel-heading"><Film size={21} aria-hidden="true"/><div><h2>Add to StreamList</h2><p>Start building your watchlist</p></div></div>
        <StreamForm onAddTitle={handleAddTitle}/>
      </div>
      <div className="watch-panel" aria-label="Your streaming list">
        <div className="watch-header">
          <div><h2><ListChecks size={23} aria-hidden="true"/> My StreamList</h2><p>{items.length} title{items.length === 1 ? '' : 's'} · {completedCount} completed</p></div>
          {items.length > 0 && <button className="clear-btn" type="button" onClick={() => {if (window.confirm('Remove all titles from your StreamList?')) setItems([]);}}><Trash2 size={16} aria-hidden="true"/> Clear all</button>}
        </div>
        <div className="filters" aria-label="Filter titles">
          {[['all','All'],['active','To watch'],['completed','Completed']].map(([value,label]) => <button type="button" key={value} aria-pressed={filter===value} className={`filter-btn ${filter===value ? 'selected' : ''}`} onClick={() => setFilter(value)}>{label}</button>)}
        </div>
        {displayed.length ? <ul className="watch-list">{displayed.map((item) => <StreamItem key={item.id} item={item} onToggle={handleToggle} onEdit={handleEdit} onDelete={handleDelete}/>)}</ul> : <div className="empty-state">{items.length ? 'No titles match this filter.' : 'Your list is empty. Add a movie or show above to get started.'}</div>}
        <p className="persistence-note"><Database size={15} aria-hidden="true"/> {storageError ? 'Browser storage is unavailable. Changes may not survive a refresh.' : 'Your watchlist saves automatically on this device.'}</p>
      </div>
      <div className="week-label"><strong>Week 4 AI-reviewed features</strong><span>Add · edit · complete · delete · filter · persistent localStorage · cross-tab updates</span></div>
    </section>
  );
}
