import { useState, type ChangeEvent } from 'react';
import { Download, FileDown, FileUp, Github, Upload, X } from 'lucide-react';
import type { MesaPayload } from '../data/shieldData';

interface GhConfig {
  repo: string;
  branch: string;
  path: string;
  token: string;
}

const GH_CFG_KEY = 'op_v13_gh_cfg';
const DEFAULT_GH_CFG: GhConfig = {
  repo: 'Bryan-OLima/EscudoOrdem',
  branch: 'main',
  path: 'mesa.json',
  token: '',
};

function loadGhConfig(): GhConfig {
  try {
    const raw = localStorage.getItem(GH_CFG_KEY);
    return raw ? { ...DEFAULT_GH_CFG, ...JSON.parse(raw) } : DEFAULT_GH_CFG;
  } catch {
    return DEFAULT_GH_CFG;
  }
}

function utf8ToB64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function b64ToUtf8(b64: string): string {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

interface SyncModalProps {
  open: boolean;
  onClose: () => void;
  collectPayload: () => MesaPayload;
  applyPayload: (payload: MesaPayload) => void;
  showToast: (msg: string) => void;
}

export function SyncModal({
  open,
  onClose,
  collectPayload,
  applyPayload,
  showToast,
}: SyncModalProps) {
  const [cfg, setCfg] = useState<GhConfig>(loadGhConfig);
  const [lastGhSha, setLastGhSha] = useState<string | null>(null);
  const [status, setStatus] = useState<{ msg: string; isErr: boolean } | null>(null);

  if (!open) return null;

  const persistCfg = (next: GhConfig): GhConfig => {
    const normalized: GhConfig = {
      repo: next.repo.trim() || DEFAULT_GH_CFG.repo,
      branch: next.branch.trim() || 'main',
      path: next.path.trim().replace(/^\/+/, '') || 'mesa.json',
      token: next.token.trim(),
    };
    setCfg(normalized);
    try {
      localStorage.setItem(GH_CFG_KEY, JSON.stringify(normalized));
    } catch {
      // ignore storage failure
    }
    return normalized;
  };

  const handlePull = async () => {
    const current = persistCfg(cfg);
    setStatus({ msg: 'Carregando do GitHub...', isErr: false });
    try {
      const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
      if (current.token) headers.Authorization = `Bearer ${current.token}`;
      const url = `https://api.github.com/repos/${current.repo}/contents/${current.path}?ref=${encodeURIComponent(current.branch)}&_=${Date.now()}`;
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status} — confira repo, branch, arquivo ou token.`);
      const file = await res.json();
      setLastGhSha(file.sha || null);
      const contentText = file.content ? b64ToUtf8(file.content) : '{}';
      const parsed = contentText.trim() ? (JSON.parse(contentText) as MesaPayload) : {};
      applyPayload(parsed);
      setStatus({ msg: `Carregado com sucesso! (${new Date().toLocaleTimeString('pt-BR')})`, isErr: false });
      showToast('Dados carregados do GitHub');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatus({ msg: `Erro ao carregar: ${msg}`, isErr: true });
    }
  };

  const handlePush = async () => {
    const current = persistCfg(cfg);
    if (!current.token) {
      setStatus({ msg: 'Cole seu Fine-grained PAT do GitHub para salvar no repositório.', isErr: true });
      return;
    }
    setStatus({ msg: 'Salvando no GitHub...', isErr: false });
    try {
      const apiBase = `https://api.github.com/repos/${current.repo}/contents/${current.path}`;
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${current.token}`,
        'Content-Type': 'application/json',
      };
      let sha = lastGhSha;
      const metaRes = await fetch(`${apiBase}?ref=${encodeURIComponent(current.branch)}&_=${Date.now()}`, { headers });
      if (metaRes.ok) {
        const meta = await metaRes.json();
        sha = meta.sha || sha;
      } else if (metaRes.status !== 404) {
        throw new Error(`HTTP ${metaRes.status} ao verificar o arquivo.`);
      }
      const jsonStr = JSON.stringify(collectPayload(), null, 2);
      const body: Record<string, string> = {
        message: `Atualiza ${current.path} via Escudo do Mestre`,
        content: utf8ToB64(jsonStr),
        branch: current.branch,
      };
      if (sha) body.sha = sha;
      const putRes = await fetch(apiBase, { method: 'PUT', headers, body: JSON.stringify(body) });
      if (!putRes.ok) {
        const errBody = await putRes.json().catch(() => ({}));
        throw new Error(errBody.message || `HTTP ${putRes.status}`);
      }
      const out = await putRes.json();
      setLastGhSha(out.content?.sha || sha);
      setStatus({ msg: `Salvo em ${current.repo}/${current.path} (${new Date().toLocaleTimeString('pt-BR')})`, isErr: false });
      showToast('mesa.json salvo no GitHub!');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatus({ msg: `Erro ao salvar: ${msg}`, isErr: true });
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(collectPayload(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mesa.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setStatus({ msg: 'Arquivo mesa.json baixado!', isErr: false });
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as MesaPayload;
        applyPayload(parsed);
        setStatus({ msg: `Importado de ${file.name}!`, isErr: false });
        showToast('Backup JSON importado');
      } catch {
        setStatus({ msg: 'Arquivo JSON inválido.', isErr: true });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="shield-panel modal-box">
        <div className="divider-bottom flex items-center justify-between pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Github className="icon-lg text-ink-950" />
            <h2 className="title-hand">Sync GitHub (mesa.json)</h2>
          </div>
          <button type="button" onClick={onClose} className="icon-btn p-1" aria-label="Fechar modal">
            <X className="icon-md" />
          </button>
        </div>

        <p className="text-11 leading-snug text-ink-700 mb-3">
          Sincroniza suas <strong>Anotações</strong>, <strong>Rastreador de Mesa</strong>,{' '}
          <strong>Fixados</strong> e <strong>Histórico de Dados</strong> direto no arquivo JSON do seu
          repositório. O token fica salvo apenas neste navegador (<code>localStorage</code>).
        </p>

        <div className="space-y-2-5 text-xs">
          <div>
            <label className="field-label" htmlFor="ghRepo">Repositório (usuario/repo)</label>
            <input
              id="ghRepo"
              type="text"
              value={cfg.repo}
              onChange={(e) => setCfg({ ...cfg, repo: e.target.value })}
              className="field w-full font-mono text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="field-label" htmlFor="ghBranch">Branch</label>
              <input
                id="ghBranch"
                type="text"
                value={cfg.branch}
                onChange={(e) => setCfg({ ...cfg, branch: e.target.value })}
                className="field w-full font-mono text-xs"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="ghPath">Arquivo</label>
              <input
                id="ghPath"
                type="text"
                value={cfg.path}
                onChange={(e) => setCfg({ ...cfg, path: e.target.value })}
                className="field w-full font-mono text-xs"
              />
            </div>
          </div>
          <div>
            <label className="field-label" htmlFor="ghToken">Token GitHub (Fine-grained PAT)</label>
            <input
              id="ghToken"
              type="password"
              placeholder="github_pat_..."
              value={cfg.token}
              onChange={(e) => setCfg({ ...cfg, token: e.target.value })}
              className="field w-full font-mono text-xs"
            />
            <p className="mt-1 text-10 text-ink-600">
              Permissão necessária: <strong>Contents: Read and write</strong> apenas neste repo.
            </p>
          </div>
        </div>

        {status && (
          <div
            className={`shield-card sync-status ${
              status.isErr ? 'sync-status--error' : 'sync-status--ok'
            }`}
          >
            {status.msg}
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handlePull}
            className="btn-light inline-flex items-center justify-center gap-1-5 py-2 transition"
          >
            <Download className="icon-sm" />
            <span>Carregar do Repo</span>
          </button>
          <button
            type="button"
            onClick={handlePush}
            className="btn-dark inline-flex items-center justify-center gap-1-5 py-2 transition"
          >
            <Upload className="icon-sm" />
            <span>Salvar no Repo</span>
          </button>
        </div>

        <div className="divider-top mt-3 pt-3 flex flex-wrap items-center justify-between gap-2 text-11">
          <button
            type="button"
            onClick={handleExport}
            className="link-btn inline-flex items-center gap-1 font-bold"
          >
            <FileDown className="icon-sm" />
            <span>Baixar mesa.json</span>
          </button>
          <label className="link-btn inline-flex items-center gap-1 font-bold cursor-pointer">
            <FileUp className="icon-sm" />
            <span>Importar .json</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              persistCfg(cfg);
              setStatus({ msg: 'Configuração salva neste navegador.', isErr: false });
            }}
            className="link-crimson font-bold"
          >
            Salvar Config
          </button>
        </div>
      </div>
    </div>
  );
}
