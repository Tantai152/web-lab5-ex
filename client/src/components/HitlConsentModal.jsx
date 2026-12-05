import { ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

export default function HitlConsentModal({
  isOpen = false,
  prompt = '',
  onApprove,
  onReject,
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onReject}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        className="relative w-full max-w-md mx-4 bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 animate-in fade-in slide-in-from-top-2 duration-300"
      >
        <div className="flex flex-col gap-4 p-6">
          {/* Security warning banner */}
          <div className="flex items-start gap-3 rounded-lg border border-amber-100 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/10 p-3">
            <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                Human confirmation required
              </h3>
              <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
                This action mutates public state. It cannot be auto-approved from untrusted
                third-party text. Please review before approving.
              </p>
            </div>
          </div>

          {/* Prompt text */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4">
            <p className="text-sm text-zinc-800 dark:text-zinc-100 font-mono whitespace-pre-wrap break-words">
              {prompt}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onReject}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700/50 transition-colors"
            >
              <XCircle className="h-4 w-4" /> Reject Action
            </button>
            <button
              type="button"
              onClick={onApprove}
              className="inline-flex items-center gap-2 rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
            >
              <CheckCircle2 className="h-4 w-4" /> Approve &amp; Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
