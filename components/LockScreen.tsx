// components/LockScreen.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

const LS_UNLOCK_KEY = "loveos_unlocked_v1";

function requestFullscreen() {
    const el: any = document.documentElement;
    if (document.fullscreenElement) return;

    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); // Safari (mostly macOS)
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
}

export default function LockScreen({ onUnlocked }: { onUnlocked: () => void }) {
    const [code, setCode] = useState("");
    const [tries, setTries] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [shake, setShake] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // ✅ Choose ONE secret (easy + iconic)
    // Options: "golgappa", "bubu", "batak", "cody"
    const SECRET = useMemo(() => "golgappa", []);

    useEffect(() => {
        const onChange = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener("fullscreenchange", onChange);
        return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    const timeText = useMemo(() => {
        const d = new Date();
        const hh = d.getHours();
        const mm = String(d.getMinutes()).padStart(2, "0");
        const h12 = ((hh + 11) % 12) + 1;
        const ampm = hh >= 12 ? "PM" : "AM";
        return `${h12}:${mm} ${ampm}`;
    }, []);

    const hintText = useMemo(() => {
        if (tries >= 4) return "Hint 2: starts with ‘gol’ 😭";
        if (tries >= 2) return "Hint 1: your first nickname 🥺";
        return "Hint: it’s a secret word only you know 💗";
    }, [tries]);

    function doShake() {
        setShake(true);
        window.setTimeout(() => setShake(false), 350);
    }

    function tryUnlock() {
        const guess = code.trim().toLowerCase();

        if (!guess) {
            setError("Type the secret word 💗");
            doShake();
            return;
        }

        if (guess !== SECRET) {
            setTries((t) => t + 1);
            setError("Nope 😤 Try again");
            doShake();
            return;
        }

        // success
        try {
            localStorage.setItem(LS_UNLOCK_KEY, "1");
        } catch { }
        setError(null);
        onUnlocked();
    }

    return (
        <div className="relative h-full w-full flex flex-col">
            {/* Wallpaper */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: "url(/wallpaper.png)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.22)]" />

            {/* Status bar */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-5 text-[12px] text-white drop-shadow">
                <div className="font-semibold">{timeText}</div>
                <div className="flex items-center gap-2 opacity-95">
                    <span className="rounded-full bg-[rgba(0,0,0,0.18)] px-2 py-1">
                        Love OS
                    </span>
                    <span className="rounded-full bg-[rgba(0,0,0,0.18)] px-2 py-1">
                        Locked 🔒
                    </span>
                </div>
            </div>

            {/* Center card */}
            <div className="relative z-10 flex-1 flex items-center justify-center px-6">
                <div
                    className={[
                        "w-full max-w-[330px]",
                        "rounded-[26px]",
                        "bg-[rgba(255,255,255,0.18)] backdrop-blur-md",
                        "border border-[rgba(255,255,255,0.22)]",
                        "shadow-[0_24px_60px_rgba(0,0,0,0.35)]",
                        "p-5",
                        shake ? "animate-[shake_0.35s_ease-in-out]" : "",
                    ].join(" ")}
                >
                    <div className="text-white">
                        <div className="text-[18px] font-bold drop-shadow">Hi Renuka 💗</div>
                        <div className="mt-1 text-[13px] text-white/90">
                            Enter the secret word to unlock Love OS.
                        </div>

                        <div className="mt-4">
                            {/* Fullscreen (only on lock screen) */}
                            {!isFullscreen && (
                                <>
                                    <button
                                        onClick={() => {
                                            try {
                                                requestFullscreen();
                                            } catch { }
                                        }}
                                        className="w-full rounded-[16px] bg-[rgba(0,0,0,0.25)] border border-[rgba(255,255,255,0.22)] py-3 text-[13px] font-semibold text-white backdrop-blur-md active:scale-[0.99]"
                                    >
                                        Enter Full Screen 📱
                                    </button>

                                    <div className="mt-2 rounded-[14px] bg-[rgba(0,0,0,0.18)] border border-[rgba(255,255,255,0.18)] px-3 py-2 text-[11px] text-white/85 backdrop-blur-md">
                                        iPhone tip: Share → <b>Add to Home Screen</b> for perfect full
                                        screen 💗
                                    </div>
                                </>
                            )}

                            <input
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && tryUnlock()}
                                placeholder="Secret word…"
                                className="mt-3 w-full rounded-[16px] bg-[rgba(0,0,0,0.22)] border border-[rgba(255,255,255,0.18)] px-4 py-3 text-[14px] text-white placeholder:text-white/60 outline-none"
                            />

                            <button
                                onClick={tryUnlock}
                                className="mt-3 w-full rounded-[16px] bg-[rgba(255,255,255,0.20)] border border-[rgba(255,255,255,0.22)] py-3 text-[14px] font-semibold text-white backdrop-blur-md active:scale-[0.99]"
                            >
                                Unlock 🔓
                            </button>

                            {/* Hint area (stable height; no layout jump) */}
                            <div className="mt-3 h-[40px] rounded-[14px] bg-[rgba(0,0,0,0.22)] border border-[rgba(255,255,255,0.18)] px-3 flex items-center text-[12px] text-white/90 backdrop-blur-md">
                                {error ? `${error} • ` : ""}
                                {hintText}
                            </div>

                            {/* tiny helper */}
                            <div className="mt-3 text-[11px] text-white/75">
                                (Psst… it’s one of your nicknames 😌)
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Keyframes */}
            <style jsx>{`
        @keyframes shake {
          0% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(-6px);
          }
          40% {
            transform: translateX(6px);
          }
          60% {
            transform: translateX(-4px);
          }
          80% {
            transform: translateX(4px);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
        </div>
    );
}
