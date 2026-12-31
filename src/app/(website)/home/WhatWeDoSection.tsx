"use client";

import Image from "next/image";
import { PiFactory, PiGlobeHemisphereEast, PiHandshake, PiPackage, PiPawPrint, PiPlant } from "react-icons/pi";
import { motion } from "framer-motion";

const servicesData = [
    { id: 1, title: "Crop Farming", description: "Cultivation of high-value crops including maize, ginger, cassava, and seasonal vegetables using modern irrigation.", image: "/dsfassets/images/PHOTO-2026-07-04-15-08-54.jpg", icon: <PiPlant /> },
    { id: 2, title: "Livestock Feed Production", description: "Formulating nutrient-dense, high-quality feed solutions tailored for poultry, ruminants, pigs, and rabbits.", image: "/dsfassets/JuncaoGrass.jpeg", icon: <PiPawPrint /> },
    { id: 3, title: "Feed Pellet Manufacturing", description: "Operating advanced milling systems to compress raw ingredients into highly digestible, low-waste feed pellets.", image: "/dsfassets/LivestockFeedProductSectionImg1.jpeg", icon: <PiFactory /> },
    { id: 4, title: "Raw Material Sourcing", description: "Ethically sourcing and processing high-quality agricultural raw materials to maintain a reliable supply chain.", image: "/dsfassets/Farm1.png", icon: <PiPackage /> },
    { id: 5, title: "Farmer Support", description: "Providing expert agricultural consulting, technical support, and partnership opportunities for local farmers.", image: "/dsfassets/Generalimg3.jpeg", icon: <PiHandshake /> },
    { id: 6, title: "Export-Ready Processing", description: "Building the infrastructure for future export-ready crop processing to put Ghanaian agriculture on the global map.", image: "/dsfassets/FactoryImage.jpeg", icon: <PiGlobeHemisphereEast /> },
];

export default function WhatWeDoSection() {
    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: (index % 3) * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        })
    };

    return (
        <section id="whatwedo" className="relative section-space bg-[#EDF2EC]">

            <div className="absolute top-0 left-0 w-full -translate-y-[99%] z-10 pointer-events-none">
                <img src="/assets/img/home-1/service/top-shape.png" alt="Top Edge" className="w-full h-auto block" />
            </div>

            <div className="site-container relative z-20">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-12"
                >
                    <span className="section-label is-centered"><Image src="/assets/img/sub-title.svg" alt="" width={18} height={18} /> What We Do</span>
                    <h2 className="section-title">Comprehensive Agribusiness Solutions</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={cardVariants}
                        >
                            <div className="group">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                                <h3 className="mt-5 mb-1.5 flex items-center gap-2.5 text-[20px] font-bold text-[#0A2803]">
                                    <span className="text-2xl text-[#5B8C51]">{service.icon}</span>
                                    {service.title}
                                </h3>
                                <p className="section-text">{service.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full translate-y-[99%] z-10 pointer-events-none">
                <img src="/assets/img/home-1/service/top-shape.png" alt="Bottom Edge" className="w-full h-auto block rotate-180" />
            </div>
        </section>
    );
}