import { useMemo, useRef, useState } from 'react';
import { SEARCH_INDEX } from '../../../data/shieldData';

export function useGlobalSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCat, setSearchCat] = useState('all');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter((item) => {
      const matchesText = `${item.title} ${item.badge} ${item.text} ${item.category}`
        .toLowerCase()
        .includes(q);
      const matchesCat = searchCat === 'all' || item.category === searchCat;
      return matchesText && matchesCat;
    });
  }, [searchQuery, searchCat]);

  return { searchQuery, setSearchQuery, searchCat, setSearchCat, searchMatches, searchInputRef };
}
