"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EyeOutlined } from "@ant-design/icons";
import { FaStar } from "react-icons/fa";

// Strictly matching your Mongoose Schema
interface ProductCardProps {
    product: {
        _id: string;
        name: string;
        thumbnailUrl?: string; // Optional from schema
        price: number;
        compareAtPrice?: number;
        quantity: number; // For inventory checking
        unitOfMeasure: string; // e.g., 'bag', 'kg', 'head'
        averageRating?: number;
        badge?: string; // e.g., 'Fresh', 'Top Seller'
    };
    index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
    const {
        _id,
        name,
        thumbnailUrl,
        price,
        compareAtPrice,
        quantity,
        unitOfMeasure,
        averageRating = 5,
        badge
    } = product;

    // 1. Dynamic Discount Calculation
    let discount = null;
    if (compareAtPrice && compareAtPrice > price) {
        const percentage = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
        discount = `${percentage}% Off`;
    }

    // 2. Inventory Check
    const isOutOfStock = quantity <= 0;

    // 3. Grid entrance animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 35 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                delay: (index % 4) * 0.12, // Staggers based on grid position
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const productUrl = `https://shop.dibankofarms.com/shop/product?id=${_id}`;

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="group h-full flex flex-col !bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_40px_rgba(91,140,81,0.12)] transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2"
        >
            {/* IMAGE SECTION */}
            <div className="relative h-[240px] w-full overflow-hidden !bg-white bg-[#F9FCF8] flex items-center justify-center">

                {thumbnailUrl ? (
                    <img
                        src={thumbnailUrl}
                        alt={name}
                        className={`w-full h-full object-cover transition-transform duration-700 ${isOutOfStock ? 'grayscale opacity-70' : 'group-hover:scale-110'}`}
                        loading="lazy"
                    />
                ) : (
                    <div className="text-gray-300 font-bold">No Image Available</div>
                )}

                {/* Floating Badges Stack (Respects Mongoose 'badge' field) */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
                    {isOutOfStock ? (
                        <span className="bg-red-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                            Sold Out
                        </span>
                    ) : (
                        <>
                            {badge && (
                                <span className="bg-[#5B8C51] text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                                    {badge}
                                </span>
                            )}
                            {discount && (
                                <span className="bg-[#EDDD5E] text-[#0A2803] text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                                    {discount}
                                </span>
                            )}
                        </>
                    )}
                </div>

                {/* Modern Hover Blur Action Overlay (Single Eye Icon) */}
                <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center justify-center group-hover:bottom-8 transition-all duration-500 z-20">
                    <Link
                        href={productUrl}
                        className="w-[50px] h-[50px] sm:w-[56px] sm:h-[56px] !bg-white rounded-full flex items-center justify-center text-[#0A2803] text-2xl shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:!bg-[#5B8C51] hover:text-white transition-all duration-300 scale-90 group-hover:scale-100"
                        title="View Details"
                    >
                        <EyeOutlined />
                    </Link>
                </div>

                <div className="absolute inset-0 bg-[#0A2803]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>
            </div>

            {/* CONTENT BODY SECTION */}
            <div className="p-5 md:p-6 flex flex-col flex-grow bg-white z-10">

                {/* Mongoose averageRating Field */}
                <div className="flex items-center gap-1 text-[12px] mb-3">
                    {[...Array(5)].map((_, starIdx) => (
                        <FaStar
                            key={starIdx}
                            className={`${starIdx < averageRating ? "text-[#EDDD5E]" : "text-gray-200"}`}
                        />
                    ))}
                </div>

                {/* Title Text */}
                <h3 className="text-[18px] md:text-[20px] font-extrabold text-[#0A2803] hover:text-[#5B8C51] transition-colors duration-300 line-clamp-2 mb-4 leading-tight">
                    <Link href={productUrl}>
                        {name}
                    </Link>
                </h3>

                {/* Price Point Layout Structure (Includes Mongoose unitOfMeasure) */}
                <div className="mt-auto pt-4 border-t border-dashed border-gray-200 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-[18px] font-black text-[#5C6672]">
                        ₵{price.toFixed(2)} <span className="text-sm font-semibold">/ {unitOfMeasure}</span>
                    </span>

                    {compareAtPrice && compareAtPrice > price && (
                        <del className="text-sm font-bold text-gray-400">
                            ₵{compareAtPrice.toFixed(2)}
                        </del>
                    )}
                </div>

            </div>
        </motion.div>
    );
}