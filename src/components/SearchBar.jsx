import { useState } from 'react';

export default function SearchBar({ onSearch, isSearching, t }) {
  const [term, setTerm] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(term);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3 sm:flex-row">
      <input
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder={t.searchPlaceholder}
        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
      />
      <button
        type="submit"
        disabled={isSearching}
        className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-900 transition hover:bg-cyan-300 disabled:cursor-wait disabled:bg-cyan-400/60"
      >
        {isSearching ? t.searching : t.search}
      </button>
    </form>
  );
}