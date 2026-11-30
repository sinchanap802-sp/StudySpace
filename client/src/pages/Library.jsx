import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { getResources } from '../api.js';
import { useSaved } from '../context/SavedContext.jsx';
import ResourceCard from '../components/ResourceCard.jsx';

export default function Library() {
  const [data, setData] = useState([]);
  const [q, setQ] = useState('');
  const [subject, setSubject] = useState('All');
  const [error, setError] = useState('');

  const { toggle, isSaved } = useSaved();

  useEffect(() => {
    getResources()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  const subjects = [
    'All',
    ...new Set(data.map((x) => x.subject).filter(Boolean))
  ];

  const shown = useMemo(() => {
    return data.filter((x) => {
      const searchText = `
        ${x.title || ''}
        ${x.description || ''}
        ${x.subject || ''}
      `.toLowerCase();

      const matchesSubject =
        subject === 'All' ||
        (x.subject || '').toLowerCase() === subject.toLowerCase();

      const matchesSearch =
        searchText.includes(q.trim().toLowerCase());

      return matchesSubject && matchesSearch;
    });
  }, [data, q, subject]);

  return (
    <section className="page">
      <span className="eyebrow">THE RESOURCE LIBRARY</span>

      <h1>
        Find your next <em>aha moment.</em>
      </h1>

      <p className="intro">
        Browse notes and guides, all in one simple place.
      </p>

      <label className="search">
        <Search size={18} />

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search notes or topics..."
        />
      </label>

      <div className="filters">
        {subjects.map((s) => (
          <button
            className={s === subject ? 'active' : ''}
            key={s}
            onClick={() => setSubject(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {error ? (
        <p className="error">{error}</p>
      ) : (
        <>
          <p className="count">
            {shown.length} resources found
          </p>

          <div className="grid">
            {shown.map((x) => (
              <ResourceCard
                key={x.id}
                item={x}
                saved={isSaved(x.id)}
                onToggle={toggle}
              />
            ))}
          </div>

          {shown.length === 0 && (
            <p>No resources found. Try a different search.</p>
          )}
        </>
      )}
    </section>
  );
}