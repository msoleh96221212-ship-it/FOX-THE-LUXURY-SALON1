import { useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Sparkles,
  Upload,
  Link2,
  Check,
  Loader2,
  X,
} from 'lucide-react';
import {
  MEDIA_LIBRARY,
  isSafeMediaUrl,
} from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

interface CmsImagePickerProps {
  label?: string;
  value: string;
  onChange: (newUrl: string, meta?: { isRealSalonPhoto?: boolean; alt?: string }) => void;
  contextTitle?: string;
  contextDescription?: string;
  contextCategory?: string;
}

export function CmsImagePicker({
  label = 'Visual Asset',
  value,
  onChange,
  contextTitle = '',
  contextDescription = '',
  contextCategory = '',
}: CmsImagePickerProps) {
  const { adminToken } = useSalonCms();
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [urlInputOpen, setUrlInputOpen] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [errorNote, setErrorNote] = useState<string | null>(null);
  const [aiMatching, setAiMatching] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorNote(null);
    setStatusNote(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorNote('Please select a valid PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrorNote('Image must be under 2 MB so it saves smoothly in browser storage.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (result && isSafeMediaUrl(result)) {
        onChange(result, { isRealSalonPhoto: true });
        setStatusNote(`Uploaded "${file.name}"`);
      } else {
        setErrorNote('Could not read image data.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleApplyUrl = () => {
    setErrorNote(null);
    setStatusNote(null);
    const trimmed = urlDraft.trim();
    if (!isSafeMediaUrl(trimmed)) {
      setErrorNote('Enter a valid https://, http://, or /assets/ image URL.');
      return;
    }
    onChange(trimmed, { isRealSalonPhoto: trimmed.startsWith('/assets/aistudio/') });
    setUrlDraft('');
    setUrlInputOpen(false);
    setStatusNote('Applied custom image URL');
  };

  const handleAiMatchLook = async () => {
    if (!adminToken || aiMatching) return;
    setErrorNote(null);
    setStatusNote(null);
    setAiMatching(true);
    try {
      const res = await fetch('/api/admin/suggest-visual', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          title: contextTitle,
          description: contextDescription,
          category: contextCategory,
          candidates: MEDIA_LIBRARY.map((m) => ({
            id: m.id,
            label: m.label,
            category: m.category,
          })),
        }),
      });
      const data = (await res.json()) as {
        assetId?: string;
        editorialAlt?: string;
        artNote?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorNote(data.error || 'AI visual match unavailable right now.');
        return;
      }
      const found = MEDIA_LIBRARY.find((m) => m.id === data.assetId);
      if (found) {
        onChange(found.src, {
          isRealSalonPhoto: found.isRealSalonPhoto,
          alt: data.editorialAlt,
        });
        setStatusNote(data.artNote || `Matched: ${found.label}`);
      }
    } catch {
      setErrorNote('Unable to connect to AI visual director.');
    } finally {
      setAiMatching(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.11] p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-[#E8CF7A]">{label}</span>
        {value.startsWith('/assets/aistudio/') && (
          <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[10px] text-[#E8CF7A]">
            Real Salon Photo
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#111115] border border-white/[0.14] shrink-0">
          {value ? (
            <img
              src={value}
              alt={contextTitle || label}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9E968C]">
              <ImageIcon className="w-5 h-5" />
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 flex-1">
          <button
            type="button"
            onClick={() => {
              setLibraryOpen((v) => !v);
              setUrlInputOpen(false);
            }}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.14] hover:border-[#D4AF37]/60 text-[11px] font-medium text-[#FAF8F5] hover:text-[#E8CF7A] transition-colors cursor-pointer"
          >
            <ImageIcon className="w-3 h-3 text-[#D4AF37]" />
            <span>{libraryOpen ? 'Hide Library' : 'FOX Media Library'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleAiMatchLook()}
            disabled={aiMatching}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/16 border border-[#D4AF37]/45 hover:bg-[#D4AF37] hover:text-[#08080A] text-[11px] font-semibold text-[#E8CF7A] transition-colors disabled:opacity-55 cursor-pointer"
          >
            {aiMatching ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            <span>{aiMatching ? 'Matching...' : 'AI Match Look'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] hover:border-[#D4AF37]/50 text-[11px] text-[#FAF8F5]/90 hover:text-[#E8CF7A] transition-colors cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            <span>Upload</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setUrlInputOpen((v) => !v);
              setLibraryOpen(false);
            }}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] hover:border-[#D4AF37]/50 text-[11px] text-[#FAF8F5]/90 hover:text-[#E8CF7A] transition-colors cursor-pointer"
          >
            <Link2 className="w-3 h-3" />
            <span>Paste URL</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      {statusNote && (
        <p className="text-[11px] text-[#E8CF7A] flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>{statusNote}</span>
        </p>
      )}
      {errorNote && (
        <p className="text-[11px] text-[#F2C7BE]">{errorNote}</p>
      )}

      {urlInputOpen && (
        <div className="flex items-center gap-2 pt-1">
          <input
            type="url"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://... or /assets/aistudio/..."
            className="flex-1 min-h-[38px] rounded-full bg-white/[0.06] border border-white/[0.15] px-3.5 py-1.5 text-xs text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/60"
          />
          <button
            type="button"
            onClick={handleApplyUrl}
            className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => setUrlInputOpen(false)}
            aria-label="Cancel URL input"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.06] text-[#9E968C] hover:text-[#FAF8F5] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {libraryOpen && (
        <div className="pt-2 border-t border-white/[0.09]">
          <p className="text-[10px] text-[#9E968C] mb-2">
            Select from all 6 real FOX Srinagar studio photos + 11 editorial visuals:
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
            {MEDIA_LIBRARY.map((asset) => {
              const selected = asset.src === value;
              return (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => {
                    onChange(asset.src, { isRealSalonPhoto: asset.isRealSalonPhoto });
                    setLibraryOpen(false);
                    setStatusNote(`Selected: ${asset.label}`);
                  }}
                  className={`group relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40'
                      : 'border-white/[0.12] hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div className="aspect-[4/3] w-full bg-[#111115]">
                    <img
                      src={asset.src}
                      alt={asset.label}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-1.5 bg-[#0B0B0F]/95">
                    <div className="text-[9px] text-[#FAF8F5]/90 leading-tight line-clamp-2">
                      {asset.label}
                    </div>
                  </div>
                  {asset.isRealSalonPhoto && (
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-full bg-[#08080A]/80 text-[8px] font-medium text-[#E8CF7A] border border-[#D4AF37]/40">
                      Real
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
