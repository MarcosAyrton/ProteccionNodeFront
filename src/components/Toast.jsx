import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const Toast = createContext(null);
export const useToasts = () => useContext(Toast);

const icons = {
  success: (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-emerald-300">
      <path fill="currentColor" d="m9 16.17l-3.88-3.88L4.7 13.7L9 18l12-12l-1.41-1.41z" />
    </svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-rose-300">
      <path fill="currentColor" d="M11 15h2v2h-2zm0-8h2v6h-2z" />
      <path fill="currentColor" d="M1 21h22L12 2z" opacity=".4" />
    </svg>
  ),
  info: (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-indigo-300">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity=".2" />
      <path fill="currentColor" d="M11 17h2v-6h-2zm0-8h2V7h-2z" />
    </svg>
  ),
  warn: (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-amber-300">
      <path fill="currentColor" d="M1 21h22L12 2z" opacity=".35" />
      <path fill="currentColor" d="M11 16h2v2h-2zm0-6h2v4h-2z" />
    </svg>
  ),
};

const toneStyles = {
  success: 'border-emerald-400/30',
  error: 'border-rose-400/30',
  info: 'border-white/15',
  warn: 'border-amber-400/30',
};

function genId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Math.random().toString(36).slice(2);
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((message, type = 'info', opts = {}) => {
    const id = genId();
    const timeout = opts.timeout ?? 2500;
    const action = opts.action || null; // { label, onClick }
    setToasts((list) => [...list, { id, message, type, action }]);
    if (timeout) {
      setTimeout(() => dismiss(id), timeout);
    }
    return id;
  }, [dismiss]);

  const api = useMemo(
    () => ({
      push,
      dismiss,
      success: (m, opts) => push(m, 'success', opts),
      error: (m, opts) => push(m, 'error', opts),
      info: (m, opts) => push(m, 'info', opts),
      warn: (m, opts) => push(m, 'warn', opts),
    }),
    [push, dismiss]
  );

  return (
    <Toast.Provider value={api}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              role="status"
              className={`glass rounded-xl px-4 py-3 border ${toneStyles[t.type] || toneStyles.info} shadow-lg`}
            >
              <div className="flex items-center gap-3">
                {icons[t.type] || icons.info}
                <span className="text-sm text-white">{t.message}</span>
                {t.action ? (
                  <button
                    onClick={() => {
                      try { t.action.onClick?.(); } finally { dismiss(t.id); }
                    }}
                    className="ml-auto text-indigo-300 hover:text-indigo-200 underline decoration-dotted"
                  >
                    {t.action.label}
                  </button>
                ) : (
                  <button
                    onClick={() => dismiss(t.id)}
                    className="ml-auto text-white/60 hover:text-white"
                    aria-label="Cerrar notificación"
                    title="Cerrar"
                  >
                    ✕
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Toast.Provider>
  );
}