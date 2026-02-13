import { motion, AnimatePresence } from 'framer-motion';
import { HiCheckCircle, HiXCircle, HiX } from 'react-icons/hi';

const Toast = ({ message, type, onClose }) => {
    return (
        <div className="fixed bottom-4 right-4 z-50">
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.3 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                    className={`flex items-center w-full max-w-sm p-4 rounded-lg shadow-lg border backdrop-blur-md ${type === 'success'
                            ? 'bg-gray-900/90 border-emerald-500/50 text-emerald-50 shadow-emerald-500/10'
                            : 'bg-gray-900/90 border-red-500/50 text-red-50 shadow-red-500/10'
                        }`}
                >
                    <div className="flex-shrink-0">
                        {type === 'success' ? (
                            <HiCheckCircle className="w-5 h-5 text-emerald-400" />
                        ) : (
                            <HiXCircle className="w-5 h-5 text-red-400" />
                        )}
                    </div>
                    <div className="ml-3 text-sm font-medium">{message}</div>
                    <button
                        onClick={onClose}
                        className="ml-4 -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex items-center justify-center h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                    >
                        <HiX className="w-4 h-4" />
                    </button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Toast;
