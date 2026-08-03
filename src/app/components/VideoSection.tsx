"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretRightFilled, CloseOutlined } from "@ant-design/icons";

export default function VideoSection() {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    return (
        <section className="relative w-full h-[500px] md:h-[700px] flex items-center justify-center overflow-hidden">

            {/* 1. BACKGROUND LAYER (z-0) */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0"
                style={{ backgroundImage: `url('/assets/img/home-1/video.png')` }}
            />

            {/* 2. OVERLAY LAYER (z-10) */}
            <div className="absolute inset-0 bg-black/20 z-10" />

            {/* 3. PLAY BUTTON LAYER (z-30 - Highly Elevated) */}
            <div className="relative z-30 flex items-center justify-center">
                {/* Sibling Pulse Ring (Separated to prevent masking issues) */}
                <div className="absolute w-24 h-24 md:w-32 md:h-32 bg-white rounded-full animate-ping opacity-30 duration-1000" />

                {/* Clickable Button */}
                <motion.button
                    onClick={() => setIsVideoOpen(true)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.3)] group cursor-pointer border-none outline-none"
                    aria-label="Play Video"
                >
                    <CaretRightFilled className="text-[#5B8C51] text-4xl md:text-5xl ml-2 group-hover:text-[#0A2803] transition-colors duration-300" />
                </motion.button>
            </div>

            {/* 4. TORN EDGES LAYER (z-20) */}

            {/* Top Torn Edge */}
            <div className="absolute top-0 left-0 w-full leading-none z-20 text-white pointer-events-none rotate-180">
                <svg
                    className="w-full h-8 md:h-12"
                    viewBox="0 0 1920 80"
                    fill="currentColor"
                    preserveAspectRatio="none"
                >
                    <path d="M0,80 L1920,80 L1920,40 C1850,65 1750,25 1650,55 C1550,20 1450,75 1350,30 C1250,60 1150,15 1050,65 C950,25 850,70 750,35 C650,50 550,15 450,60 C350,20 250,75 150,30 C50,60 0,40 0,40 Z" />
                </svg>
            </div>

            {/* Bottom Torn Edge */}
            <div className="absolute bottom-0 left-0 w-full leading-none z-20 text-white pointer-events-none">
                <svg
                    className="w-full h-8 md:h-12"
                    viewBox="0 0 1920 80"
                    fill="currentColor"
                    preserveAspectRatio="none"
                >
                    <path d="M0,80 L1920,80 L1920,40 C1850,65 1750,25 1650,55 C1550,20 1450,75 1350,30 C1250,60 1150,15 1050,65 C950,25 850,70 750,35 C650,50 550,15 450,60 C350,20 250,75 150,30 C50,60 0,40 0,40 Z" />
                </svg>
            </div>

            {/* 5. MODAL LAYER (z-50) */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-12 backdrop-blur-sm"
                        onClick={() => setIsVideoOpen(false)}
                    >
                        <button
                            className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 bg-white/10 hover:bg-[#5B8C51] rounded-full flex items-center justify-center text-white text-xl transition-all duration-300"
                            onClick={() => setIsVideoOpen(false)}
                        >
                            <CloseOutlined />
                        </button>

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ duration: 0.4, type: "spring", bounce: 0.25 }}
                            className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {isVideoOpen && (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/oO1bqDBHZvg?autoplay=1&rel=0&modestbranding=1`}
                                    title="Farm Tour Video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                ></iframe>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}