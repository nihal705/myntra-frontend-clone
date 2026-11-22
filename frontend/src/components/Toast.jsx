import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Toast = () => {
  const [toasts, setToasts] = useState([]);
  const bag = useSelector((state) => state.bag);
  const wishlist = useSelector((state) => state.wishlist);
  const prevBagLength = useSelector((state) => state.bag.length);
  
  useEffect(() => {
    // This would be triggered by Redux actions
    // For now, we'll keep it as a placeholder
  }, []);

  // Auto-dismiss toast after 3 seconds
  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        setToasts((prev) => prev.slice(1));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toasts]);

  const addToast = (message, type = 'success') => {
    setToasts((prev) => [...prev, { id: Date.now(), message, type }]);
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-message toast-${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;