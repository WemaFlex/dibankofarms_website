"use client";

import { useEffect, useRef, useState } from "react";

interface TurnstileOptions {
    sitekey: string | undefined;
    action: string;
    theme: "light" | "dark";
    size: "normal" | "compact";
    "response-field": boolean;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "error-callback": () => boolean;
    "unsupported-callback": () => void;
}

declare global {
    interface Window {
        turnstile?: {
            render: (container: HTMLElement, options: TurnstileOptions) => string | undefined;
            remove: (widgetId: string) => void;
        };
    }
}

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const NORMAL_WIDTH = 300;

let scriptPromise: Promise<void> | null = null;

function loadScript(): Promise<void> {
    scriptPromise ??= new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = SCRIPT_URL;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => {
            script.remove();
            scriptPromise = null;
            reject(new Error("Turnstile could not load"));
        };
        document.head.appendChild(script);
    });
    return scriptPromise;
}

interface TurnstileProps {
    action: "contact" | "newsletter";
    theme: "light" | "dark";
    /** Receives the token, or an empty string when it is no longer usable. Must be stable, such as a state setter. */
    onToken: (token: string) => void;
}

/** Cloudflare's security check. A token works once, so change `key` to get a new one. */
export default function Turnstile({ action, theme, onToken }: TurnstileProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hasFailed, setHasFailed] = useState(false);

    useEffect(() => {
        let isActive = true;
        let widgetId: string | undefined;

        const fail = () => {
            if (!isActive) return;
            onToken("");
            setHasFailed(true);
        };

        loadScript()
            .then(() => {
                const container = containerRef.current;
                if (!isActive || !container) return;
                widgetId = window.turnstile?.render(container, {
                    sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
                    action,
                    theme,
                    size: container.offsetWidth < NORMAL_WIDTH ? "compact" : "normal",
                    "response-field": false,
                    callback: (token) => {
                        setHasFailed(false);
                        onToken(token);
                    },
                    "expired-callback": () => onToken(""),
                    "error-callback": () => {
                        fail();
                        return true;
                    },
                    "unsupported-callback": fail,
                });
                if (!widgetId) fail();
            })
            .catch(fail);

        return () => {
            isActive = false;
            if (widgetId) window.turnstile?.remove(widgetId);
        };
    }, [action, theme, onToken]);

    return (
        <div>
            <div ref={containerRef} className="min-h-[65px]" />
            {hasFailed && (
                <p role="alert" className={`mt-2 font-bold ${theme === "dark" ? "text-red-300" : "text-red-700"}`}>
                    The security check could not load. Please refresh the page, or email us at <a href="mailto:info@dibankofarms.com" className="underline">info@dibankofarms.com</a>.
                </p>
            )}
        </div>
    );
}
