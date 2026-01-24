import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate a shorter loading time for prototype feel, or wait for window load
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.8, ease: "easeInOut" }
                    }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900"
                >
                    <div className="relative">
                        {/* Animated Rings */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="w-24 h-24 rounded-full border-t-4 border-r-4 border-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                        />
                        <motion.div
                            animate={{
                                rotate: -360,
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                rotate: { duration: 2.5, repeat: Infinity, ease: "linear" },
                                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute inset-0 w-24 h-24 rounded-full border-b-4 border-l-4 border-[#EC4899] shadow-[0_0_15px_rgba(236,72,153,0.5)]"
                        />

                        {/* Center Logo/Icon Pulse */}
                        <motion.div
                            animate={{
                                opacity: [0.3, 1, 0.3],
                                scale: [0.8, 1, 0.8]
                            }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="w-10 h-10 bg-gradient-to-tr from-[#3B82F6] via-[#A855F7] to-[#EC4899] rounded-xl rotate-45 flex items-center justify-center shadow-xl">
                                <div className="w-6 h-6 bg-slate-900 rounded-lg -rotate-45 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Loading Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="absolute bottom-20 flex flex-col items-center"
                    >
                        <span className="text-white text-sm font-bold uppercase tracking-[0.3em] mb-2">Hado Global</span>
                        <div className="flex gap-1">
                            <motion.div
                                animate={{ backgroundColor: ["#3B82F6", "#A855F7", "#EC4899", "#3B82F6"] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="w-12 h-1 rounded-full"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Loader;
