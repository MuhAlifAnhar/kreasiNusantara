import { CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-[#123B2A] px-4 py-3 text-sm font-medium text-[#F7F4EC] shadow-xl border border-[#C9A96E]/40 animate-fade-in"
    >
      {toast.type === 'info' ? (
        <Info className="h-4 w-4 text-[#C9A96E] shrink-0" />
      ) : (
        <CheckCircle2 className="h-4 w-4 text-[#C9A96E] shrink-0" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}
