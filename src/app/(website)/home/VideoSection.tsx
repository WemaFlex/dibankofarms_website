"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaretRightFilled, CloseOutlined } from "@ant-design/icons";

export default function VideoSection() {
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const youtubeId = "oO1bqDBHZvg";

    return (
        <section className="relative w-full h-[500px] md:h-[700px] overflow-hidden isolate z-10 -mb-[60px] md:-mb-[80px]">
            {/* THE FIX: Added z-10 and -mb-[60px] md:-mb-[80px] to the section above to overlap the next section */}

            {/* =========================================
                RAGGED EDGE MASKS
                ========================================= */}
            {/* LAYER 1: TOP RAGGED MASK STENCIL */}
            <div
                className="absolute inset-0 w-full h-full z-0"
                style={{
                    WebkitMaskImage: "url('/assets/img/home-1/service/top-shape.png'), linear-gradient(to bottom, black, black)",
                    WebkitMaskPosition: "top left, 0 80px",
                    WebkitMaskSize: "100% 80px, 100% calc(100% - 80px)",
                    WebkitMaskRepeat: "no-repeat, no-repeat",
                    maskImage: "url('/assets/img/home-1/service/top-shape.png'), linear-gradient(to bottom, black, black)",
                    maskPosition: "top left, 0 80px",
                    maskSize: "100% 80px, 100% calc(100% - 80px)",
                    maskRepeat: "no-repeat, no-repeat",
                }}
            >
                {/* LAYER 2: BOTTOM RAGGED MASK STENCIL (Inverted) */}
                <div
                    className="w-full h-full scale-y-[-1] origin-center"
                    style={{
                        WebkitMaskImage: "url('/assets/img/home-1/service/top-shape.png'), linear-gradient(to bottom, black, black)",
                        WebkitMaskPosition: "top left, 0 80px",
                        WebkitMaskSize: "100% 80px, 100% calc(100% - 80px)",
                        WebkitMaskRepeat: "no-repeat, no-repeat",
                        maskImage: "url('/assets/img/home-1/service/top-shape.png'), linear-gradient(to bottom, black, black)",
                        maskPosition: "top left, 0 80px",
                        maskSize: "100% 80px, 100% calc(100% - 80px)",
                        maskRepeat: "no-repeat, no-repeat",
                    }}
                >
                    {/* LAYER 3: CONTENT RESTORATION (Flipped back upright) */}
                    <div className="w-full h-full scale-y-[-1] origin-center relative flex items-center justify-center">

                        {/* 1. PHYSICAL IMAGE BACKGROUND */}
                        <img
                            src="/dsfassets/images/PHOTO-2026-07-03-07-01-40.jpg"
                            alt="Farm Field Background"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        {/* 2. DARK OVERLAY */}
                        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />

                        {/* 3. PLAY BUTTON */}
                        <button
                            onClick={() => setIsVideoOpen(true)}
                            className="relative z-50 flex items-center justify-center group cursor-pointer border-none outline-none bg-transparent"
                            aria-label="Play Video"
                        >
                            {/* Ping Ring */}
                            <span className="absolute w-20 h-20 md:w-28 md:h-28 bg-white rounded-full animate-ping opacity-40 duration-1000" />

                            {/* Main White Button */}
                            <span className="relative w-20 h-20 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-110">
                                <CaretRightFilled className="text-[#5B8C51] text-4xl md:text-5xl ml-2 group-hover:text-[#0A2803] transition-colors duration-300" />
                            </span>
                        </button>

                    </div>
                </div>
            </div>

            {/* =========================================
                MODAL LAYER
                ========================================= */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12 backdrop-blur-sm"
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
                            className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                                title="Farm Tour Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="absolute inset-0 w-full h-full"
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}