import { useState } from 'react';
import { Info } from 'lucide-react';
import { Dialog } from './Dialog';
import disclaimer from '../data/disclaimer.json';

const STORAGE_KEY = 'op_v13_disclaimer_ack';

function wasAcknowledged(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/** Aviso de projeto não oficial: aparece uma vez por navegador, até o usuário confirmar. */
export function DisclaimerDialog() {
  const [open, setOpen] = useState(() => !wasAcknowledged());

  const acknowledge = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignora falhas de armazenamento: o aviso reaparece na próxima visita
    }
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      title={disclaimer.title}
      onClose={acknowledge}
      dismissible={false}
      icon={<Info className="icon-lg" aria-hidden="true" />}
      footer={
        <button type="button" onClick={acknowledge} className="btn-dark dialog-btn" data-autofocus="">
          {disclaimer.confirmLabel}
        </button>
      }
    >
      {disclaimer.paragraphs.map((text) => (
        <p key={text} className="disclaimer-paragraph">
          {text}
        </p>
      ))}
    </Dialog>
  );
}
