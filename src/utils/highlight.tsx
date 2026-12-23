import type { ReactNode } from 'react';

/** Destaca (com <mark>) as ocorrências de `query` dentro de `text`, ignorando maiúsculas/minúsculas. */
export function renderHighlighted(text: string, query: string): ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={idx} className="highlight-mark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
