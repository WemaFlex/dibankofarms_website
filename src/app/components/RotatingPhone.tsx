"use client";

import { useEffect, useState } from "react";

const PHONES = [
    { label: "+233 24 452 2879", href: "tel:+233244522879" },
    { label: "+233 540 765 641", href: "tel:+233540765641" },
];
const INTERVAL_MS = 4000;

/** Shows one phone number at a time. Pauses on hover or focus so it can be clicked or copied. */
export default function RotatingPhone() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(() => setActive((i) => (i + 1) % PHONES.length), INTERVAL_MS);
        return () => clearInterval(timer);
    }, [paused]);

    return (
        // Both numbers share one grid cell, so the width never jumps
        <span
            className="grid overflow-hidden whitespace-nowrap"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            {PHONES.map(({ label, href }, i) => (
                <a
                    key={href}
                    href={href}
                    className={`col-start-1 row-start-1 transition-all duration-500 motion-reduce:transition-none ${i === active ? "visible opacity-100 translate-y-0" : "invisible opacity-0 translate-y-full"}`}
                >
                    {label}
                </a>
            ))}
        </span>
    );
}
