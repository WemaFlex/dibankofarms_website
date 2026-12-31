"use client";

import { useLayoutEffect } from "react";

// Must stay self-contained: it is also turned into text and run as an inline script.
function startPreloader() {
    const root = document.documentElement;
    if (root.dataset.preloader) return;
    let seen = false;
    try {
        seen = localStorage.getItem("preloaderSeen") === "1";
        localStorage.setItem("preloaderSeen", "1");
    } catch {}
    root.dataset.preloader = seen ? "skip" : "show";
    if (seen) return;
    const start = Date.now();
    const finish = () => {
        setTimeout(() => { root.dataset.preloader = "done"; }, Math.max(0, 700 - (Date.now() - start)));
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", finish);
    else finish();
}

export default function Preloader() {
    // The "/" redirect page is rendered in the browser, where inline scripts do not run.
    useLayoutEffect(startPreloader, []);

    return (
        <>
            <div className="preloader" aria-hidden="true">
                <img src="/assets/img/logo/black-logo.svg" alt="" width={130} height={130} />
            </div>
            {/* Runs before React loads, so returning visitors never see a flash */}
            <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `(${startPreloader.toString()})()` }} />
        </>
    );
}
