"use client";
import { useState } from 'react';
import Lottie from 'lottie-react';
import { motion, AnimatePresence } from 'framer-motion';

import catAnimationData from '../../public/animations/cat-animation.json';

export const CatEasterEgg = () => {
    const [status, setStatus] = useState<'hidden' | 'active'>('hidden');

    const handleToggle = () => {
        if (status === 'hidden') {
            setStatus('active');
            setTimeout(() => setStatus('hidden'), 6000);
        } else {
            setStatus('hidden');
        }
    };

    return (
        <div className="absolute bottom-0 right-10 z-[200] pointer-events-none w-64 h-64 flex items-end justify-center overflow-hidden">
            <AnimatePresence>

                {/* PATINHA */}
                {status === 'hidden' && (
                    <motion.button
                        key="pata-trigger"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, x: 100, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        whileHover={{ y: -10, scale: 1.1 }}
                        onClick={handleToggle}
                        className="pointer-events-auto cursor-pointer text-5xl absolute bottom-2 bg-transparent border-none outline-none overflow-hidden"
                    >
                        🐾
                    </motion.button>
                )}

                {/* GATINHO */}
                {status === 'active' && (
                    <motion.div
                        key="gato-lottie"
                        initial={{ y: 200, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 200, opacity: 0 }}
                        transition={{ type: "spring", damping: 15, stiffness: 100 }}
                        className="w-64 h-64 md:w-80 md:h-80 pointer-events-auto absolute bottom-0 overflow-hidden"
                    >
                        <Lottie
                            animationData={catAnimationData}
                            loop={true}
                            className="w-full h-full"
                        />
                        <div
                            onClick={() => setStatus('hidden')}
                            className="absolute inset-0 cursor-pointer"
                        />
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
};