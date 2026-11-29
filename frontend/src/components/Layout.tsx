import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { ChevronDown, Cpu, Loader2 } from 'lucide-react';
import { ApprovalBell } from './ApprovalBell';
import { Sidebar } from './Sidebar/Sidebar';
import { SystemPulse } from './SystemPulse';
import { useAppStore } from '../lib/store';
import { checkHealth } from '../lib/api';

export function Layout() {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen);
  const selectedModel = useAppStore((s) => s.selectedModel);
  const modelLoading = useAppStore((s) => s.modelLoading);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const [apiReachable, setApiReachable] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => checkHealth().then(setApiReachable);
    check();
    const interval = setInterval(check, 30000);
    const onFocus = () => check();
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full overflow-hidden relative" style={{ paddingTop: '3px' }}>
      <div className="hud-backdrop" aria-hidden="true" />
      <SystemPulse apiReachable={apiReachable} />
      <ApprovalBell />

      {/* Health check banner */}
      {apiReachable === false && (
        <div
          className="flex items-center gap-3 px-4 py-2 text-sm shrink-0"
          style={{
            background: 'color-mix(in srgb, var(--color-error) 8%, transparent)',
            borderBottom: '1px solid color-mix(in srgb, var(--color-error) 15%, transparent)',
            color: 'var(--color-text)',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: 'var(--color-error)' }}
          />
          <span>Cannot reach OpenJarvis backend</span>
          <button
            onClick={() => navigate('/settings')}
            className="text-sm underline cursor-pointer ml-auto shrink-0"
            style={{ color: 'var(--color-accent)' }}
          >
            Change URL
          </button>
        </div>
      )}

      <div className="flex flex-1 min-h-0 relative z-10">
        <Sidebar />
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/40 md:hidden"
            onClick={() => useAppStore.getState().setSidebarOpen(false)}
          />
        )}
        <main className="flex-1 flex flex-col min-w-0 h-full relative overflow-hidden" style={{ background: 'transparent' }}>
          <header className="relative z-10 flex h-12 shrink-0 items-center justify-between px-5 md:px-7" style={{ borderBottom: '1px solid var(--color-border)', background: 'color-mix(in srgb, var(--color-bg) 92%, transparent)' }}>
            <span className="text-xs tracking-[0.24em] font-semibold" style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-hud)' }}>TINT</span>
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex max-w-[min(48vw,360px)] items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors cursor-pointer"
              style={{ background: 'var(--color-bg-secondary)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
              title="Choose provider or local model"
              aria-label={`Choose model or provider. Current: ${selectedModel || 'Select model'}`}
            >
              {modelLoading ? <Loader2 size={14} className="animate-spin" style={{ color: 'var(--color-accent)' }} /> : <Cpu size={14} style={{ color: 'var(--color-accent)' }} />}
              <span className="truncate">{selectedModel || 'Choose provider / local model'}</span>
              <ChevronDown size={13} className="shrink-0" style={{ color: 'var(--color-text-tertiary)' }} />
            </button>
          </header>
          <div className="flex-1 flex flex-col min-w-0 min-h-0 relative z-[2]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
