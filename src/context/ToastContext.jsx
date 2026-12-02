
import { createContext, useContext, useState, useCallback } from "react";
import ToastContainer from "../components/ToastContainer.jsx";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  // The list of active toasts
  const [toasts, setToasts] = useState([]);

  // Dismiss a toast by its ID
  const dismissToast = useCallback((id) => {
    setToasts((prevToasts) =>
      prevToasts.filter((toast) => toast.id !== id)
    );
  }, []);

  // Show a new toast
  const showToast = useCallback(
    (message, type = "info", duration = 3000) => {
      // Generate a unique ID
      const id = crypto.randomUUID();

      // Add the new toast to the array
      setToasts((prevToasts) => [
        ...prevToasts,
        { id, message, type, duration },
      ]);

      // Automatically dismiss after the duration
      setTimeout(() => dismissToast(id), duration);
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

// Custom hook to access toast functions
export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside a ToastProvider");
  }

  return context;
}
