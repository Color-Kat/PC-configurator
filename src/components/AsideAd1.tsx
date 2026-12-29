import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";

import mascotImg from "@assets/colorvpn/mascot.png";
import { copyToClipboard } from "@/utils/copyToClipboard.ts";
import { COLORVPN_SCENES } from "./colorvpnScenes";
import "./colorvpnBanner.css";

const SCENE_MS = 4500;
const PROMO_CODE = "RX4D";
const BOT_URL = "https://t.me/colorvpnbot?start=rx4d";
const SITE_URL = "https://lk.colorbit.org/?campaign=rx4d&start=rx4d";

function prefersReducedMotion(): boolean {
    try {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
        return false;
    }
}

export const AsideAd1 = memo(() => {
    const [index, setIndex] = useState(0);
    const [copied, setCopied] = useState(false);
    const reduced = useMemo(prefersReducedMotion, []);
    const press = useRef<{ x: number; y: number } | null>(null);
    const swiped = useRef(false);
    const count = COLORVPN_SCENES.length;

    const go = (next: number) => setIndex(((next % count) + count) % count);

    useEffect(() => {
        if (reduced) return;
        const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), SCENE_MS);
        return () => window.clearTimeout(timer);
    }, [reduced, index, count]);

    useEffect(() => {
        if (!copied) return;
        const t = window.setTimeout(() => setCopied(false), 1800);
        return () => window.clearTimeout(t);
    }, [copied]);

    const onStagePointerDown = (e: React.PointerEvent) => {
        if ((e.target as HTMLElement).closest("button, a")) return;
        swiped.current = false;
        press.current = { x: e.clientX, y: e.clientY };
    };

    const onStagePointerUp = (e: React.PointerEvent) => {
        const start = press.current;
        press.current = null;
        if (!start) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            swiped.current = true;
            go(index + (dx < 0 ? 1 : -1));
        }
    };

    const handleBannerClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (swiped.current) {
            swiped.current = false;
            return;
        }
        if ((e.target as HTMLElement).closest("a, button")) return;
        window.open(BOT_URL, "_blank", "noopener,noreferrer");
    };

    const handleBannerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if ((e.target as HTMLElement).closest("a, button")) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            window.open(BOT_URL, "_blank", "noopener,noreferrer");
        }
    };

    const handleCopyPromo = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!(await copyToClipboard(PROMO_CODE))) {
            toast.error("Не удалось скопировать промокод");
            return;
        }
        setCopied(true);
        toast.success(`Промокод ${PROMO_CODE} скопирован`);
    };

    const scene = COLORVPN_SCENES[index];

    return (
        <div
            className="cvpn-banner"
            role="link"
            tabIndex={0}
            aria-label="Перейти в ColorVPN в Telegram"
            onClick={handleBannerClick}
            onKeyDown={handleBannerKeyDown}
        >
            <div className="cvpn-inner">
                <div className="cvpn-reel-col">
                    <section
                        aria-label="Преимущества ColorVPN"
                        className="cvpn-stage-section"
                        onPointerDown={onStagePointerDown}
                        onPointerUp={onStagePointerUp}
                        onPointerCancel={() => {
                            press.current = null;
                        }}
                    >
                        <div aria-hidden="true" className="cvpn-ambient-light" />
                        <div aria-hidden="true" className="cvpn-dot-grid" />

                        <div key={scene.key} className="cvpn-scene">
                            <div aria-hidden="true" className="cvpn-visual-slot">
                                <div
                                    className="cvpn-visual-scale"
                                    dangerouslySetInnerHTML={{ __html: scene.html }}
                                />
                            </div>
                            <h2 className="cvpn-scene-title cvpn-text" style={{ animationDelay: "0.25s" }}>
                                {scene.title}
                            </h2>
                            {scene.subtitle && (
                                <p className="cvpn-scene-sub cvpn-text" style={{ animationDelay: "0.4s" }}>
                                    {scene.subtitle}
                                </p>
                            )}
                        </div>
                    </section>

                    <div
                        className="cvpn-segments"
                        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
                    >
                        {COLORVPN_SCENES.map((s, i) => (
                            <button
                                key={s.key}
                                type="button"
                                aria-label={s.title}
                                aria-current={i === index}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    go(i);
                                }}
                                className="cvpn-seg-btn"
                            >
                                <span className="cvpn-seg-track">
                                    {(i < index || (i === index && reduced)) && (
                                        <span className="cvpn-seg-fill" />
                                    )}
                                    {i === index && !reduced && (
                                        <span key={index} className="cvpn-seg-fill cvpn-seg-anim" />
                                    )}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="cvpn-footer-col">
                    <div className="cvpn-brand-row">
                        <a
                            href={SITE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="ColorVPN"
                            className="cvpn-logo"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={mascotImg} alt="" className="cvpn-mascot" />
                            <span className="cvpn-wordmark" aria-hidden="true">
                                <span className="cvpn-word-color">Color</span>
                                <span className="cvpn-vpnw">VPN</span>
                            </span>
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyPromo}
                            title="Нажмите, чтобы скопировать промокод"
                            className="cvpn-promo-chip"
                        >
                            <span>{copied ? "Скопировано" : "Промо"}</span>
                            {!copied && <span className="cvpn-promo-code">{PROMO_CODE}</span>}
                        </button>
                    </div>

                    <div className="cvpn-links">
                        <a
                            href={BOT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cvpn-btn-holo"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <span aria-hidden="true" className="cvpn-btn-shine" />
                            <svg
                                aria-hidden="true"
                                className="cvpn-btn-icon"
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M21.4 4.2a1.2 1.2 0 0 0-1.26-.15L3.3 11.1a1.1 1.1 0 0 0 .08 2.05l4.14 1.38 1.6 5.02a1 1 0 0 0 1.67.4l2.33-2.32 4.1 3.04a1.2 1.2 0 0 0 1.88-.72l2.68-14.3a1.2 1.2 0 0 0-.38-1.45Zm-3.6 3.55-7.45 6.72-.42 3.12-1.08-3.4 8.95-6.44Z" />
                            </svg>
                            <span>@colorvpnbot</span>
                        </a>

                        <a
                            href={SITE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cvpn-btn-ghost"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <svg
                                aria-hidden="true"
                                className="cvpn-ghost-icon"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="9.5" />
                                <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
                            </svg>
                            <span>lk.colorbit.org</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
});
