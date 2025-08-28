import React, { createContext, useContext, useState, ReactNode } from 'react';

type ToastStatus = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  message: string;
  status: ToastStatus;
}

interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, status?: ToastStatus) => void;
  removeToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, status: ToastStatus = 'info') => {
    const id = Date.now();
    const newToast: Toast = { id, message, status };
    setToasts(prev => [...prev, newToast]);

    // remove after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`px-4 py-2 rounded-xl text-white shadow ${
              toast.status === 'success'
                ? 'bg-emerald-600'
                : toast.status === 'error'
                  ? 'pink-background'
                  : 'bg-blue-600'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within a ToastProvider');
  return context.showToast;
};
