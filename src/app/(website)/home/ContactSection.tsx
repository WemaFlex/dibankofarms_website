"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Button } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { FormSubmitError, RATE_LIMIT_MESSAGE, SECURITY_MESSAGE, submitForm, type ContactFormData } from "@/actions/forms";
import Turnstile from "@/app/components/Turnstile";

export default function ContactSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [token, setToken] = useState("");
    const [attempt, setAttempt] = useState(0);
    const [isMissingToken, setIsMissingToken] = useState(false);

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

    // Without "always", an offline visitor would wait on a paused request instead of seeing an error.
    const { mutate, isPending, isSuccess, isError, error } = useMutation({
        mutationFn: submitForm,
        networkMode: "always",
    });
    const invalidFields = error instanceof FormSubmitError ? error.fields : [];
    const failReason = error instanceof FormSubmitError ? error.reason : undefined;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isPending) return;
        setIsMissingToken(!token);
        if (!token) return;
        const form = e.currentTarget;
        const fields = Object.fromEntries(new FormData(form)) as Omit<ContactFormData, "form" | "token">;
        mutate({ form: "contact", ...fields, token }, {
            onSuccess: () => form.reset(),
            onSettled: () => {
                setToken("");
                setAttempt((count) => count + 1);
            },
        });
    };

    // Reusable styling for the form inputs
    const inputClasses = "w-full bg-[#EDF2EC]/60 border border-transparent focus:border-[#5B8C51] focus:bg-white focus:ring-4 focus:ring-[#5B8C51]/15 rounded-2xl px-6 py-4 text-[#0A2803] font-medium placeholder:text-[#5C6672]/60 outline-none transition-all duration-300";

    return (
        <section className="relative section-space bg-white overflow-hidden" ref={sectionRef}>

            {/* TOP SHAPE DIVIDER (To bridge from the previous green section) */}
            <div className="absolute top-0 left-0 w-full -translate-y-[99%] z-20 pointer-events-none">
                <img
                    src="/assets/img/home-1/service/top-shape.png"
                    alt="Top Edge Divider"
                    className="w-full h-auto block"
                />
            </div>

            {/* Floating Background Shape */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes floatY {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float-y {
                    animation: floatY 7s ease-in-out infinite;
                }
            `}} />

            <div className="absolute top-20 right-10 opacity-20 pointer-events-none animate-float-y z-0 hidden lg:block">
                <img src="/assets/img/home-1/contact-shape.png" alt="Decorative Shape" />
            </div>

            <div className="site-container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT SIDE: Contact Form */}
                    <div className="max-w-xl">

                        {/* Section Header */}
                        <div className={`mb-10 transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                            <span className="section-label"><Image src="/assets/img/sub-title.svg" alt="" width={18} height={18} /> Contact Us</span>
                            <h2 className="section-title mb-4">
                                Contact Us for Organic & Natural Products
                            </h2>
                            <p className="section-text">
                                Have questions about our products, bulk orders, or farming practices? Fill out the form below and our team will get back to you promptly.
                            </p>
                        </div>

                        {/* The Form */}
                        <form
                            id="contact-form"
                            className="flex flex-col gap-5"
                            onSubmit={handleSubmit}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Name Input */}
                                <div
                                    className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                    style={{ transitionDelay: '100ms' }}
                                >
                                    <input type="text" name="name" placeholder="Enter name" aria-label="Name" aria-invalid={invalidFields.includes("name")} maxLength={100} className={inputClasses} required />
                                </div>

                                {/* Email Input */}
                                <div
                                    className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                    style={{ transitionDelay: '200ms' }}
                                >
                                    <input type="email" name="email" placeholder="Enter email" aria-label="Email" aria-invalid={invalidFields.includes("email")} maxLength={254} className={inputClasses} required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Phone Input */}
                                <div
                                    className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                    style={{ transitionDelay: '300ms' }}
                                >
                                    <input type="tel" name="phone" placeholder="Phone number" aria-label="Phone number" aria-invalid={invalidFields.includes("phone")} maxLength={30} className={inputClasses} />
                                </div>

                                {/* Subject Input */}
                                <div
                                    className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                    style={{ transitionDelay: '400ms' }}
                                >
                                    <input type="text" name="subject" placeholder="Your subject" aria-label="Subject" aria-invalid={invalidFields.includes("subject")} maxLength={150} className={inputClasses} required />
                                </div>
                            </div>

                            {/* Message Textarea */}
                            <div
                                className={`transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                style={{ transitionDelay: '500ms' }}
                            >
                                <textarea
                                    name="message"
                                    id="message"
                                    placeholder="Write a message..."
                                    aria-label="Message"
                                    aria-invalid={invalidFields.includes("message")}
                                    maxLength={5000}
                                    className={`${inputClasses} min-h-[160px] resize-y`}
                                    required
                                ></textarea>
                            </div>

                            {/* Spam trap: people never see this field, so only bots fill it */}
                            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                            {/* Security check, loaded when the section comes into view */}
                            <div className="min-h-[65px]">
                                {isVisible && <Turnstile key={attempt} action="contact" theme="light" onToken={setToken} />}
                            </div>

                            {/* Submit Button */}
                            <div
                                className={`mt-2 transition-all duration-700 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                                style={{ transitionDelay: '600ms' }}
                            >
                                <Button
                                    htmlType="submit"
                                    type="primary"
                                    size="large"
                                    loading={isPending}
                                    disabled={isPending}
                                    className="btn-main"
                                >
                                    {isPending ? "Sending..." : <>Send Your Message <SendOutlined className="-rotate-45 ml-2.5" /></>}
                                </Button>
                            </div>

                            <div role="status" className="text-[#0A2803] font-bold">
                                {isSuccess && !isMissingToken && "Thank you. Your message has been sent and our team will get back to you soon."}
                            </div>
                            {isMissingToken && <p role="alert" className="text-red-700 font-bold">{SECURITY_MESSAGE}</p>}
                            {isError && !isMissingToken && (
                                <p role="alert" className="text-red-700 font-bold">
                                    {invalidFields.length > 0 ? (
                                        <>Please check these fields and try again: {invalidFields.join(", ")}.</>
                                    ) : failReason === "security" ? (
                                        SECURITY_MESSAGE
                                    ) : failReason === "rate-limit" ? (
                                        RATE_LIMIT_MESSAGE
                                    ) : (
                                        <>Sorry, your message could not be sent. Please try again, or email us at <a href="mailto:info@dibankofarms.com" className="underline">info@dibankofarms.com</a>.</>
                                    )}
                                </p>
                            )}
                        </form>
                    </div>

                    {/* RIGHT SIDE: Image */}
                    <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`}>
                        <div className="relative w-full h-[500px] lg:h-[750px] rounded-[32px] overflow-hidden group">
                            <Image
                                src="/dsfassets/Generalimg2.jpeg"
                                alt="Farmer Holding Crops"
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            {/* Subtle dark gradient to make the image feel more grounded */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A2803]/40 via-transparent to-transparent"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}