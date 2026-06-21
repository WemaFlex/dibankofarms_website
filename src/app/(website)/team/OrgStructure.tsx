"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    FaUsers, FaUserTie, FaBuilding, FaShoppingCart,
    FaFileInvoiceDollar, FaBullhorn, FaIndustry,
    FaCheckCircle, FaUsersCog, FaWarehouse, FaTruck
} from "react-icons/fa";

export default function OrganizationalStructure() {
    // Structured by exact hierarchy levels
    const level3 = [
        { name: "Administration", desc: "Day-to-day operations and strategic planning.", icon: <FaBuilding /> },
        { name: "Human Resources", desc: "Supporting, training, and empowering our team.", icon: <FaUsersCog /> },
        { name: "Finance & Accounts", desc: "Managing financial health and payroll.", icon: <FaFileInvoiceDollar /> }
    ];

    const level4 = [
        { name: "Marketing, Ads & Media", desc: "Documenting our story and promoting the brand.", icon: <FaBullhorn /> },
        { name: "Sales Department", desc: "Connecting our high-quality yields with the market.", icon: <FaShoppingCart /> }
    ];

    const level5 = [
        { name: "Procurement & Logistics", desc: "Sourcing materials and managing supply chains.", icon: <FaTruck /> }
    ];

    const level6 = [
        { name: "Quality Control", desc: "Ensuring every product meets strict standards.", icon: <FaCheckCircle /> }
    ];

    const level7 = [
        { name: "Production", desc: "Driving cultivation and feed manufacturing.", icon: <FaIndustry /> },
        { name: "Warehouse", desc: "Safely storing products for distribution.", icon: <FaWarehouse /> }
    ];

    // Animations
    const flowDownVariants = {
        hidden: { opacity: 0, y: -30, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
    };

    const deptVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (index: number) => ({
            opacity: 1,
            y: 0,
            transition: { delay: (index % 3) * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        })
    };

    // Reusable Central Drop Connector
    const Spacer = () => (
        <div className="w-[2px] h-[40px] bg-[#5B8C51]/40 relative z-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#5B8C51] shadow-[0_0_8px_#5B8C51]"></div>
        </div>
    );

    // Reusable Department Card Component
    const DeptCard = ({ dept, index }: { dept: any, index: number }) => (
        <motion.div
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={deptVariants}
            className="relative z-10 group bg-white rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(91,140,81,0.15)] border border-gray-100 p-8 text-center h-full flex flex-col items-center justify-start transition-all duration-500 overflow-hidden cursor-default hover:-translate-y-1"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-[#5B8C51] to-[#3a6332] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
            <div className="relative z-10 w-16 h-16 mb-5 bg-[#F9FCF8] group-hover:bg-white/20 text-[#5B8C51] group-hover:text-[#EDDD5E] rounded-full flex items-center justify-center text-2xl transition-all duration-500 group-hover:scale-110 shadow-sm">
                {dept.icon}
            </div>
            <div className="relative z-10">
                <h6 className="text-lg font-extrabold text-[#0A2803] group-hover:text-white transition-colors duration-300 mb-2">
                    {dept.name}
                </h6>
                <p className="text-[#5C6672] group-hover:text-white/80 text-sm font-medium leading-relaxed transition-colors duration-300">
                    {dept.desc}
                </p>
            </div>
        </motion.div>
    );

    // Dynamic Row Renderer for Branching Logic
    const renderRow = (departments: any[], gridColsClass: string, maxWidthClass: string, spanWidthClass: string = "") => (
        <div className={`relative w-full ${maxWidthClass} z-0`}>
            {/* Mobile-only central continuous line */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-[#5B8C51]/40 sm:hidden -z-10"></div>

            {/* Desktop Horizontal Connecting Span (Only if > 1 item) */}
            {departments.length > 1 && (
                <div className={`hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#5B8C51]/40 ${spanWidthClass} -z-10`}>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#5B8C51] shadow-[0_0_8px_#5B8C51]"></div>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#5B8C51] shadow-[0_0_8px_#5B8C51]"></div>
                </div>
            )}

            <div className={`grid grid-cols-1 ${gridColsClass} gap-6 ${departments.length > 1 ? 'pt-0 sm:pt-[40px]' : ''}`}>
                {departments.map((dept, i) => (
                    <div key={dept.name} className="relative h-full py-4 sm:py-0">
                        {/* Desktop Vertical Drop from Span to Card */}
                        {departments.length > 1 && (
                            <div className="hidden sm:block absolute -top-[40px] left-1/2 w-[2px] h-[40px] bg-[#5B8C51]/40 -z-10"></div>
                        )}
                        <DeptCard dept={dept} index={i} />
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <section className="relative py-20 md:py-32 bg-[#F9FCF8] overflow-hidden z-0">

            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#EDDD5E]/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 -z-10"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#5B8C51]/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 -z-10"></div>

            <div className="container mx-auto px-4 lg:px-8 max-w-[1300px]">

                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="flex items-center justify-center gap-2 text-[#404A3D] font-bold text-xs uppercase tracking-wider mb-3">
                        <Image src="/assets/img/sub-title.svg" alt="Leaf Icon" width={16} height={16} />
                        Our Leadership
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0A2803]">
                        Organizational Structure
                    </h2>
                </motion.div>

                {/* THE ORGANIZATION TREE */}
                <div className="flex flex-col items-center relative z-10">

                    {/* LEVEL 1: Board of Directors */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={flowDownVariants}
                        className="w-full max-w-md cursor-pointer relative z-20"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="relative bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 p-8 text-center overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#EDDD5E] to-[#d4c54b]"></div>
                            <div className="relative z-10">
                                <div className="w-20 h-20 mx-auto bg-[#EDDD5E]/10 group-hover:bg-[#EDDD5E] text-[#EDDD5E] group-hover:text-[#0A2803] rounded-full flex items-center justify-center text-4xl mb-5 transition-all duration-500 shadow-inner">
                                    <FaUsers />
                                </div>
                                <h4 className="text-2xl font-black text-[#0A2803] group-hover:text-[#5B8C51] transition-colors duration-300">Board of Directors</h4>
                                <p className="text-[#5C6672] text-sm mt-2 font-medium">Strategic Vision & Governance</p>
                            </div>
                        </div>
                    </motion.div>

                    <Spacer />

                    {/* LEVEL 2: CEO */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={flowDownVariants}
                        className="w-full max-w-md cursor-pointer relative z-20"
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="relative bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 p-8 text-center overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#5B8C51] to-[#3a6332]"></div>
                            <div className="relative z-10">
                                <div className="w-20 h-20 mx-auto bg-[#EDF2EC] group-hover:bg-[#5B8C51] text-[#5B8C51] group-hover:text-white rounded-full flex items-center justify-center text-4xl mb-5 transition-all duration-500 shadow-inner">
                                    <FaUserTie />
                                </div>
                                <h4 className="text-2xl font-black text-[#0A2803] group-hover:text-[#5B8C51] transition-colors duration-300">CEO / Managing Director</h4>
                                <p className="text-[#5C6672] text-sm mt-2 font-medium">Executive Execution & Operations</p>
                            </div>
                        </div>
                    </motion.div>

                    <Spacer />

                    {/* LEVEL 3: Admin / HR / Finance */}
                    {renderRow(level3, "sm:grid-cols-3", "max-w-5xl", "sm:w-[calc(66.666%+16px)]")}

                    <Spacer />

                    {/* LEVEL 4: Marketing / Sales */}
                    {renderRow(level4, "sm:grid-cols-2", "max-w-3xl", "sm:w-[calc(50%+12px)]")}

                    <Spacer />

                    {/* LEVEL 5: Procurement & Logistics */}
                    {renderRow(level5, "sm:grid-cols-1", "max-w-md")}

                    <Spacer />

                    {/* LEVEL 6: Quality Control */}
                    {renderRow(level6, "sm:grid-cols-1", "max-w-md")}

                    <Spacer />

                    {/* LEVEL 7: Production / Warehouse */}
                    {renderRow(level7, "sm:grid-cols-2", "max-w-3xl", "sm:w-[calc(50%+12px)]")}

                </div>
            </div>
        </section>
    );
}