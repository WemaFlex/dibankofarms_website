"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Input, Space } from "antd";
import { useMutation } from "@tanstack/react-query";
import { FormSubmitError, RATE_LIMIT_MESSAGE, SECURITY_MESSAGE, submitForm } from "@/actions/forms";
import Turnstile from "./Turnstile";
import { EnvironmentFilled, MailFilled, PhoneFilled, FacebookFilled, YoutubeOutlined, InstagramOutlined, TikTokOutlined, WhatsAppOutlined } from "@ant-design/icons";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const [email, setEmail] = useState("");
    const [isCheckShown, setIsCheckShown] = useState(false);
    const [token, setToken] = useState("");
    const [attempt, setAttempt] = useState(0);
    const [isMissingToken, setIsMissingToken] = useState(false);
    const { mutate, isPending, isSuccess, isError, error } = useMutation({
        mutationFn: submitForm,
        networkMode: "always",
    });
    const isInvalidEmail = error instanceof FormSubmitError && error.fields.includes("email");
    const failReason = error instanceof FormSubmitError ? error.reason : undefined;

    const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isPending) return;
        setIsCheckShown(true);
        setIsMissingToken(!token);
        if (!token) return;
        const website = String(new FormData(e.currentTarget).get("website") ?? "");
        mutate({ form: "newsletter", email, website, token }, {
            onSuccess: () => setEmail(""),
            onSettled: () => {
                setToken("");
                setAttempt((count) => count + 1);
            },
        });
    };

    return (
        <footer className="relative bg-[#0A2803] text-white pt-20 pb-0 bg-cover bg-center" style={{ backgroundImage: "url('/dsfassets/images/PHOTO-2026-07-04-15-08-54.jpg')" }}>
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-[#0A2803]/90 z-0"></div>

            <div className="site-container relative z-10">

                {/* Top Subscription Row */}
                <div className="flex flex-col lg:flex-row justify-between items-center border-b border-white/20 pb-10 mb-12 gap-8">
                    <Link href="/">
                        <Image src="/assets/img/logo/white-logo.svg" alt="Dibanko Farms" width={250} height={80} />
                    </Link>
                    <div className="flex flex-col md:flex-row items-center gap-6 w-full lg:w-auto">
                        <h3 className="font-bold text-xl lg:text-2xl text-center md:text-left">Subscribe To Our Newsletter</h3>

                        <form onSubmit={handleSubscribe} className="max-w-md w-full">
                            <Space.Compact size="large" block>
                                <Input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={() => setIsCheckShown(true)}
                                    placeholder="Your email address"
                                    aria-label="Your email address"
                                    aria-invalid={isInvalidEmail}
                                    maxLength={254}
                                    required
                                />
                                <Button type="primary" htmlType="submit" loading={isPending} disabled={isPending}>
                                    {isPending ? "Sending..." : "Subscribe"}
                                </Button>
                            </Space.Compact>
                            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                            {/* Security check, loaded once the visitor uses the form */}
                            {isCheckShown && (
                                <div className="mt-3">
                                    <Turnstile key={attempt} action="newsletter" theme="dark" onToken={setToken} />
                                </div>
                            )}
                            <div role="status" className="text-[#EDDD5E] font-bold">
                                {isSuccess && !isMissingToken && <p className="mt-3">Thank you for subscribing.</p>}
                            </div>
                            {isMissingToken && <p role="alert" className="mt-3 text-red-300 font-bold">{SECURITY_MESSAGE}</p>}
                            {isError && !isMissingToken && (
                                <p role="alert" className="mt-3 text-red-300 font-bold">
                                    {isInvalidEmail ? (
                                        "Please enter a valid email address."
                                    ) : failReason === "security" ? (
                                        SECURITY_MESSAGE
                                    ) : failReason === "rate-limit" ? (
                                        RATE_LIMIT_MESSAGE
                                    ) : (
                                        <>Sorry, we could not sign you up. Please try again, or email us at <a href="mailto:info@dibankofarms.com" className="underline">info@dibankofarms.com</a>.</>
                                    )}
                                </p>
                            )}
                        </form>
                    </div>
                </div>

                {/* Main Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

                    {/* Contact Info */}
                    <div>
                        <h5 className="text-xl font-bold mb-6">Contact Us</h5>
                        <ul className="flex flex-col gap-6">
                            <li className="flex items-start gap-4">
                                <div className="bg-white/10 text-[#EDDD5E] p-3 rounded-full flex items-center justify-center"><MailFilled /></div>
                                <div>
                                    <h6 className="text-sm text-gray-400">Email us:</h6>
                                    <p className="font-bold"><a href="mailto:info@dibankofarms.com" className="hover:text-[#EDDD5E] transition-colors">info@dibankofarms.com</a></p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="bg-white/10 text-[#EDDD5E] p-3 rounded-full flex items-center justify-center"><EnvironmentFilled /></div>
                                <div>
                                    <h6 className="text-sm text-gray-400">Location:</h6>
                                    <p className="font-bold">Ejura, Ashanti Region, Ghana</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="bg-white/10 text-[#EDDD5E] p-3 rounded-full flex items-center justify-center"><PhoneFilled /></div>
                                <div>
                                    <h6 className="text-sm text-gray-400">Phone:</h6>
                                    <p className="font-bold"><a href="tel:+233244522879" className="hover:text-[#EDDD5E] transition-colors">+233 24 452 2879</a></p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Products & Services */}
                    <div>
                        <h5 className="text-xl font-bold mb-6">Our Products</h5>
                        <ul className="flex flex-col gap-4 font-semibold text-gray-300">
                            <li><Link href="/#products" className="hover:text-[#EDDD5E] transition-colors">Agriculture Foods</Link></li>
                            <li><Link href="/#products" className="hover:text-[#EDDD5E] transition-colors">Livestock</Link></li>
                            <li><Link href="/#products" className="hover:text-[#EDDD5E] transition-colors">Animal Feed</Link></li>
                        </ul>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h5 className="text-xl font-bold mb-6">Useful Links</h5>
                        <ul className="flex flex-col gap-4 font-semibold text-gray-300">
                            <li><Link href="/team" className="hover:text-[#EDDD5E] transition-colors">Meet The Team</Link></li>
                            <li><Link href="/faqs" className="hover:text-[#EDDD5E] transition-colors">Our FAQs</Link></li>
                            <li><Link href="/contact-us" className="hover:text-[#EDDD5E] transition-colors">24/7 Support</Link></li>
                            <li><Link href="/about-us" className="hover:text-[#EDDD5E] transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* Copyright Bar */}
            <div className="bg-[#1E3917] py-6 relative z-10">
                <div className="site-container flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-300 text-sm text-center md:text-left">
                        © {currentYear} Dibanko Salifu Farms. Developed by <a href="https://www.wemaflex.com" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-white">Wemaflex</a>.
                    </p>
                    <div className="flex items-center gap-6 text-xl">
                        <a href="https://www.facebook.com/dibanksalifufarms" target="_blank" rel="noreferrer" className="hover:text-[#EDDD5E] transition-colors"><FacebookFilled /></a>
                        <a href="https://www.youtube.com/@dibankofarms" target="_blank" rel="noreferrer" className="hover:text-[#EDDD5E] transition-colors"><YoutubeOutlined /></a>
                        <a href="https://www.instagram.com/dibankosalifufarms" target="_blank" rel="noreferrer" className="hover:text-[#EDDD5E] transition-colors"><InstagramOutlined /></a>
                        <a href="https://www.tiktok.com/@dibankosalifu" target="_blank" rel="noreferrer" className="hover:text-[#EDDD5E] transition-colors"><TikTokOutlined /></a>
                        <a href="https://wa.me/233559563110" target="_blank" rel="noreferrer" className="hover:text-[#EDDD5E] transition-colors"><WhatsAppOutlined /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}