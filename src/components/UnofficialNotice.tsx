import disclaimer from '../data/disclaimer.json';

/** Linha fixa discreta de aviso. `variant="page"` fica sobre o fundo escuro; `"sheet"` sobre o papel. */
export function UnofficialNotice({ variant = 'page' }: { variant?: 'page' | 'sheet' }) {
  return <p className={`unofficial-note unofficial-note--${variant}`}>{disclaimer.footerNote}</p>;
}
