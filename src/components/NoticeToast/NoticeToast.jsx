import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { EASE_OUT_EXPO } from '../../utils/animations';
import './NoticeToast.css';

export default function NoticeToast({ message, onDismiss }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="notice-toast"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        >
          <Info size={18} className="notice-toast__icon" aria-hidden="true" />
          <p className="notice-toast__text">{message}</p>
          <button
            type="button"
            className="notice-toast__close"
            aria-label="Dismiss notification"
            onClick={onDismiss}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
