import { useRef, useState } from 'react';
import {
  Pencil,
  SlidersHorizontal,
  Download,
  Upload,
  RotateCcw,
  LogOut,
  Check,
  X,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSalonCms } from '../context/SalonCmsContext';

export function AdminControlDock() {
  const {
    isAdmin,
    adminEmail,
    liveEditMode,
    setLiveEditMode,
    openStudioEditor,
    exportCmsJson,
    importCmsJson,
    resetToDefaults,
    signOut,
  } = useSalonCms();

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const importRef = useRef<HTMLInputElement | null>(null);

  if (!isAdmin) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleExport = () => {
    const json = exportCmsJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fox-salon-srinagar-cms-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported site data JSON');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = importCmsJson(content);
      if (result.ok) {
        showToast('Imported site data live');
      } else {
        showToast(result.error || 'Import failed');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <input
        ref={importRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportFile}
        className="hidden"
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-[150px] left-4 md:bottom-20 md:left-6 z-50 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-sheet border-[#E5C158]/50 text-xs text-[#E5C158]"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE (< 768px): Tiny Collapsible Frosted Pill aligned with AI Orb at bottom-[86px] */}
      <div className="fixed bottom-[86px] left-4 z-40 md:hidden">
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          aria-label="Open Partner & Staff Admin Controls"
          className="h-12 inline-flex items-center gap-2 px-4 rounded-full liquid-glass-sheet border-[#F5D376]/55 text-xs font-semibold text-[#F5D376] shadow-[0_10px_28px_rgba(0,0,0,0.65)] cursor-pointer whitespace-nowrap"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              liveEditMode ? 'bg-[#F5D376]' : 'bg-white/40'
            }`}
          />
          <span>Admin</span>
          <span aria-hidden="true" className="text-white/30">•</span>
          <span className="text-white">{liveEditMode ? 'Edit ON' : 'Studio'}</span>
        </motion.button>
      </div>

      {/* MOBILE EXPANDED ADMIN BOTTOM SHEET */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Partner & Staff Quick Controls"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSheetOpen(false)}
              className="fixed inset-0 bg-[#060608]/75 backdrop-blur-md"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full rounded-t-[32px] liquid-glass-sheet border-t border-white/20 px-5 pt-3 pb-safe"
            >
              <div
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mb-4"
              />

              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/12">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C158]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Partner &amp; Staff Studio</span>
                  </div>
                  <p className="text-[11px] text-[#DDD7CE]/75 truncate mt-0.5">
                    {adminEmail || 'Authenticated Partner'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="Close admin sheet"
                  className="w-10 h-10 rounded-full liquid-glass-tile flex items-center justify-center text-[#F8F6F2] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setLiveEditMode(!liveEditMode)}
                  className={`min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-xs font-semibold cursor-pointer ${
                    liveEditMode
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#060608]'
                      : 'liquid-glass-tile text-[#F8F6F2]'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{liveEditMode ? 'Live Edit: ON' : 'Live Edit: OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    openStudioEditor();
                  }}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full liquid-glass-tile border-[#E5C158]/45 text-xs font-semibold text-[#E5C158] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Open Full CMS</span>
                </button>

                <button
                  type="button"
                  onClick={handleExport}
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full liquid-glass-tile text-xs text-[#F8F6F2] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>Export JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => importRef.current?.click()}
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full liquid-glass-tile text-xs text-[#F8F6F2] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>Import JSON</span>
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2 pb-2">
                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetToDefaults();
                        setConfirmReset(false);
                        showToast('Restored default FOX sample data');
                      }}
                      className="min-h-[42px] px-4 py-2 rounded-full bg-[#E8B4B8] text-[#060608] text-xs font-semibold cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[42px] px-3 py-2 text-xs text-[#DDD7CE] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full liquid-glass-tile text-xs text-[#E8B4B8] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileSheetOpen(false);
                    void signOut();
                  }}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full liquid-glass-tile text-xs text-[#E8B4B8] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DESKTOP (>= 768px): Compact Luminous Liquid-Glass Floating Pill */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden md:block fixed bottom-6 left-6 z-40"
      >
        <div className="flex items-center gap-1.5 p-1.5 rounded-full liquid-glass-sheet border-[#E5C158]/45">
          <div
            title={adminEmail || 'Partner & Staff'}
            className="inline-flex items-center gap-2 pl-3 pr-2 py-1.5 text-xs font-medium text-[#E5C158] whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#E5C158]" />
            <span>Studio CMS</span>
          </div>

          <button
            type="button"
            onClick={() => setLiveEditMode(!liveEditMode)}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              liveEditMode
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#060608]'
                : 'bg-white/[0.08] text-[#F8F6F2] hover:text-[#E5C158]'
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>{liveEditMode ? 'Live Edit: ON' : 'Live Edit: OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => openStudioEditor()}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 hover:border-[#E5C158]/60 text-xs font-medium text-[#F8F6F2] hover:text-[#E5C158] transition-colors whitespace-nowrap cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Editor</span>
          </button>

          <button
            type="button"
            onClick={handleExport}
            title="Export Site Data (JSON)"
            className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs text-[#F8F6F2] hover:text-[#E5C158] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={() => importRef.current?.click()}
            title="Import Site Data (JSON)"
            className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs text-[#F8F6F2] hover:text-[#E5C158] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Import</span>
          </button>

          {confirmReset ? (
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#2A1416] border border-[#E8B4B8]/50">
              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  setConfirmReset(false);
                  showToast('Restored default FOX studio data');
                }}
                className="px-2.5 py-1 rounded-full bg-[#E8B4B8] text-[#060608] text-[11px] font-semibold cursor-pointer whitespace-nowrap"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 text-[11px] text-[#F8F6F2]/80 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              title="Reset to Default Salon Content"
              className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs text-[#F8F6F2] hover:text-[#E8B4B8] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => void signOut()}
            title="Sign Out of Partner & Staff Studio"
            className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#E8B4B8]/20 text-xs text-[#E8B4B8] transition-colors whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Sign Out</span>
          </button>
        </div>
      </motion.div>
    </>
  );
}
