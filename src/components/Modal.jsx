import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="modal-backdrop" onClick={onClose} />
                    <motion.div
                        className="modal-container"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="modal-content card">
                            <div className="modal-header">
                                {title && <h2>{title}</h2>}
                                <button onClick={onClose} className="close-btn" aria-label="Close modal">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="modal-body">
                                {children}
                            </div>
                        </div>
                    </motion.div>
                    <style>{`
            .modal-backdrop {
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              background: rgba(0, 0, 0, 0.5);
              backdrop-filter: blur(4px);
              z-index: 2000;
            }

            .modal-container {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) !important; /* override motion transform for centering */
              z-index: 2001;
              width: 90%;
              max-width: 600px;
              max-height: 90vh;
              overflow-y: auto;
            }

            .modal-content {
              background: var(--surface);
              padding: var(--spacing-lg);
              position: relative;
            }

            .modal-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-bottom: var(--spacing-md);
            }

            .modal-header h2 {
              margin: 0;
              font-size: 1.5rem;
            }

            .close-btn {
              background: transparent;
              color: var(--text-secondary);
              padding: 4px;
              border-radius: 50%;
              transition: background 0.2s;
            }

            .close-btn:hover {
              background: var(--surface-dim);
              color: var(--error);
            }
          `}</style>
                </>
            )}
        </AnimatePresence>
    );
};

export default Modal;
