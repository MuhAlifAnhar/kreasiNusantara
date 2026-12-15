import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Konfirmasi Hapus',
  message = 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
  confirmLabel = 'Ya, Hapus',
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-md rounded-2xl border border-[#242722]/10 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C66B45]/15 text-[#C66B45]">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-[#242722]/50 hover:bg-[#F7F4EC] hover:text-[#242722]"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold text-[#123B2A]">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#242722]/75">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#242722]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#242722] transition hover:bg-[#F7F4EC]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#C66B45] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A85532]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
