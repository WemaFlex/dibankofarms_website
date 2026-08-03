"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Carousel, Button, Spin, Empty } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { FaLeaf } from "react-icons/fa";

// Components & Actions
import ProductCard from "./ProductCard"; // <-- Import your newly created ProductCard!
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/products";

export default function ShopSection() {
    const [isVisible, setIsVisible] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [slidesCount, setSlidesCount] = useState(4);
    const sectionRef = useRef<HTMLDivElement>(null);

    // --- FETCH DYNAMIC PRODUCTS ---
    const { data: response, isLoading, isError } = useQuery({
        queryKey: ["featured-products"],
        queryFn: () => getProducts({ isFeatured: true }),
    });

    const products = response?.data?.results || [];

    useEffect(() => {
        setIsMounted(true);

        const updateSlidesCount = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setSlidesCount(1);
            } else if (width < 1024) {
                setSlidesCount(2);
            } else if (width < 1280) {
                setSlidesCount(3);
            } else {
                setSlidesCount(4);
            }
        };

        updateSlidesCount();
        window.addEventListener("resize", updateSlidesCount);

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            window.removeEventListener("resize", updateSlidesCount);
            observer.disconnect();
        };
    }, []);

    return (
        <section id="products" className="relative py-24 md:py-32 bg-white" ref={sectionRef}>
            <style dangerouslySetInnerHTML={{
                __html: `
                .ant-carousel .slick-dots li button {
                    background-color: #CAD2D2 !important;
                    height: 6px !important;
                    border-radius: 10px !important;
                }
                .ant-carousel .slick-dots li.slick-active button {
                    background-color: #5B8C51 !important;
                    width: 24px !important;
                }
            `}} />

            <div className="container mx-auto px-4 max-w-[1400px]">

                {/* HEADER SECTION */}
                <div className={`text-center mb-12 transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <span className="flex items-center justify-center gap-2 text-[#5B8C51] font-bold text-sm uppercase tracking-wider mb-4">
                        <span className="w-6 h-6 rounded-full !bg-white flex items-center justify-center shadow-sm">
                            <FaLeaf />
                        </span>
                        Direct From Ejura
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0A2803] mb-4">
                        Our Featured Farm Products
                    </h2>
                </div>

                {/* CONTENT SECTION */}
                <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}>

                    {isLoading ? (
                        <div className="flex justify-center items-center py-20">
                            <Spin size="large" description="Loading featured products..." />
                        </div>
                    ) : isError || products.length === 0 ? (
                        <div className="py-20 text-center">
                            <Empty description={<span className="text-[#5C6672] font-semibold">No products available at the moment.</span>} />
                        </div>
                    ) : (
                        isMounted && (
                            <div className="w-full min-w-0 overflow-hidden">
                                <Carousel
                                    dots={true}
                                    infinite={products.length > slidesCount}
                                    autoplay={true}
                                    autoplaySpeed={3500}
                                    swipeToSlide={true}
                                    slidesToShow={slidesCount} // Hardcoded to prevent single-item stretching
                                    slidesToScroll={1}
                                    className="pb-12"
                                >
                                    {products.map((product: any, index: number) => (
                                        // The px-3 padding creates the horizontal gap between cards in the carousel
                                        <div key={product._id || product.id} className="px-3 py-4 h-full">
                                            {/* We simply pass the product to the clean card component! */}
                                            <ProductCard product={product} index={index} />
                                        </div>
                                    ))}
                                </Carousel>
                            </div>
                        )
                    )}
                </div>

                {/* BOTTOM CALL TO ACTION */}
                <div className={`flex justify-center mt-6 transition-all duration-1000 delay-500 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <Link href="https://shop.dibankofarms.com/shop">
                        <Button type="primary" size="large" className="bg-[#5B8C51] hover:!bg-[#0A2803] border-none px-10 h-14 rounded-full text-[16px] flex items-center gap-2 font-bold shadow-md">
                            View Full Catalog <ArrowRightOutlined />
                        </Button>
                    </Link>
                </div>

            </div>
        </section>
    );
}