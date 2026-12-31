"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { PiGlobeHemisphereEast, PiHandshake, PiLeaf, PiMapPin, PiSealCheck, PiTruck } from "react-icons/pi";

const benefits = [
    { id: 1, title: "Locally Grown & Produced", icon: <PiMapPin /> },
    { id: 2, title: "Quality-Focused Processing", icon: <PiSealCheck /> },
    { id: 3, title: "Sustainable Farming Practices", icon: <PiLeaf /> },
    { id: 4, title: "Reliable Supply Chain", icon: <PiTruck /> },
    { id: 5, title: "Farmer-Centered Partnerships", icon: <PiHandshake /> },
    { id: 6, title: "Long-Term Vision for Ghana", icon: <PiGlobeHemisphereEast /> }
];

export default function ChooseUsSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        // FIX: Removed 'overflow-hidden' so the top and bottom negative margins don't get clipped
        <section className="relative section-space bg-[#EDF2EC] z-10" ref={sectionRef}>

            {/* TOP SHAPE DIVIDER */}
            <div className="absolute top-0 left-0 w-full -translate-y-[99%] z-20 pointer-events-none">
                <img
                    src="/assets/img/home-1/service/top-shape.png"
                    alt="Top Edge Divider"
                    className="w-full h-auto block"
                />
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes slowFloat {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation: slowFloat 6s ease-in-out infinite;
                }
            `}} />

            {/* Top Background Shape Effect */}
            <div className="absolute top-10 left-10 opacity-20 pointer-events-none animate-float" style={{ animationDelay: '1s' }}>
                <img src="/assets/img/home-1/choose/shape-1.png" alt="Decorative Shape" />
            </div>

            <div className="site-container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

                    {/* LEFT SIDE: Floating Image Cluster */}
                    <div className={`relative h-[500px] sm:h-[600px] lg:h-[640px] w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"}`}>

                        <div className="absolute top-0 left-0 w-[80%] h-[80%] rounded-[32px] overflow-hidden z-10">
                            <Image
                                src="/dsfassets/images/PHOTO-2026-06-25-22-02-13.jpg"
                                alt="Dibanko Salifu Farming"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 80vw, 40vw"
                            />
                        </div>

                        <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-[32px] overflow-hidden border-[6px] border-[#EDF2EC] z-20">
                            <Image
                                src="/dsfassets/Generalimg1.jpeg"
                                alt="Quality Feed Production"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 50vw, 25vw"
                            />
                        </div>

                        <div className="absolute top-[15%] sm:top-[20%] -right-4 sm:-right-8 bg-white p-3 sm:p-4 rounded-2xl flex items-center gap-4 z-30 animate-float border border-[#5B8C51]/10">
                            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#EDDD5E] rounded-full flex items-center justify-center flex-shrink-0">
                                <img src="/assets/img/home-1/choose/ratting-icon.png" alt="Star Rating" className="w-6 sm:w-7" />
                            </div>
                            <div>
                                <h4 className="text-[#0A2803] font-bold text-sm sm:text-base leading-tight">
                                    100% Ghanaian <br />
                                    <span className="text-[#5B8C51]">Owned Farm</span>
                                </h4>
                            </div>
                        </div>

                        <div className="absolute bottom-[20%] -left-8 z-30 animate-float" style={{ animationDelay: '2s' }}>
                            <img src="/assets/img/home-1/choose/organic-icon.png" alt="Organic" className="w-20 sm:w-24" />
                        </div>

                    </div>

                    {/* RIGHT SIDE: Content & 6 Pillars */}
                    <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`}>

                        <div className="mb-8">
                            <span className="section-label"><Image src="/assets/img/sub-title.svg" alt="" width={18} height={18} /> Our Competitive Edge</span>
                            <h2 className="section-title mb-5">
                                Committed to Quality Farming & Feed Production in Ejura
                            </h2>
                            <p className="section-text">
                                We don't just grow crops and manufacture feed; we build sustainable partnerships. Here is why businesses and farmers across the Ashanti Region trust us.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={benefit.id}
                                    className="flex items-center gap-3 border-t border-[#0A2803]/10 pt-4"
                                >
                                    <div className="flex-shrink-0 text-2xl text-[#5B8C51]">
                                        {benefit.icon}
                                    </div>
                                    <h6 className="mb-0 font-bold text-[#0A2803] text-[15px] leading-snug">
                                        {benefit.title}
                                    </h6>
                                </div>
                            ))}
                        </div>

                        <div>
                            <Link href="/about-us">
                                <Button type="primary" size="large" className="btn-main">
                                    Learn More About Us <ArrowRightOutlined />
                                </Button>
                            </Link>
                        </div>

                    </div>

                </div>
            </div>

            {/* BOTTOM SHAPE DIVIDER */}
            <div className="absolute bottom-0 left-0 w-full translate-y-[99%] z-20 pointer-events-none">
                <img
                    src="/assets/img/home-1/service/top-shape.png"
                    alt="Bottom Edge Divider"
                    className="w-full h-auto block rotate-180"
                />
            </div>

        </section>
    );
}