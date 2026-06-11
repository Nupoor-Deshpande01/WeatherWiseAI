import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchLocations, formatLocationName } from '../../api/weatherApi';
import { useDebounce } from '../../hooks/useDebounce';

export function SearchBar({ onSelect, onUseLocation, locationLoading }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debouncedQuery = useDebounce(query, 350);
  const searching = fetching || (query.trim().length > 0 && query.trim() !== debouncedQuery.trim());
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!debouncedQuery.trim()) return undefined;

    const controller = new AbortController();

    searchLocations(debouncedQuery, controller.signal)
      .then((data) => {
        setResults(data);
        setOpen(true);
        setActiveIndex(-1);
      })
      .catch(() => setResults([]))
      .finally(() => setFetching(false));

    queueMicrotask(() => setFetching(true));

    return () => controller.abort();
  }, [debouncedQuery]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (location) => {
      onSelect(location);
      setQuery(formatLocationName(location));
      setOpen(false);
      inputRef.current?.blur();
    },
    [onSelect]
  );

  const handleKeyDown = (e) => {
    if (!open || results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="glass-strong flex items-center gap-2 rounded-2xl px-4 py-3 shadow-lg shadow-black/10 transition focus-within:border-sky-400/40 focus-within:ring-2 focus-within:ring-sky-400/20">
        <Search className="h-5 w-5 shrink-0 text-white/40" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            const value = e.target.value;
            setQuery(value);
            if (!value.trim()) {
              setResults([]);
              setFetching(false);
              setOpen(false);
            } else {
              setOpen(true);
            }
          }}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search city, town, or locality…"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
          aria-label="Search for a location"
          aria-expanded={open}
          aria-controls="search-results"
          aria-autocomplete="list"
          role="combobox"
        />
        {searching && <Loader2 className="h-4 w-4 animate-spin text-sky-400" aria-hidden="true" />}
        {query && !searching && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
              setOpen(false);
            }}
            className="rounded-lg p-1 text-white/40 hover:bg-white/10 hover:text-white"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onUseLocation}
          disabled={locationLoading}
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-500/20 px-3 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-500/30 disabled:opacity-50"
          aria-label="Use my current location"
        >
          {locationLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <MapPin className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">My Location</span>
        </button>
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            id="search-results"
            role="listbox"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-auto rounded-2xl glass-strong py-2 shadow-xl"
          >
            {results.map((result, index) => (
              <li key={`${result.id}-${result.latitude}`} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  onClick={() => handleSelect(result)}
                  className={`flex w-full items-start gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-white/10 ${
                    index === activeIndex ? 'bg-white/10' : ''
                  }`}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{result.name}</p>
                    <p className="text-xs text-white/50">
                      {[result.admin1, result.country].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
