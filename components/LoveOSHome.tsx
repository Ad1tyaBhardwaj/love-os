// components/LoveOSHome.tsx
"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import ValentinesFolderModal from "./ValentinesFolderModal";
import { formatUnlockLabel, type VDay } from "../lib/valentinesWeek";

type AppKey = "notes" | "memories" | "openwhen" | "final";

const APPS: Array<{
    key: AppKey;
    label: string;
    emoji: string;
    locked?: boolean;
}> = [
        { key: "notes", label: "Notes", emoji: "💌" },
        { key: "memories", label: "Memories", emoji: "🕰️" },
        { key: "openwhen", label: "Open When", emoji: "📖" },
        { key: "final", label: "Final", emoji: "💍", locked: true }, // we’ll unlock later
    ];

export default function LoveOSHome() {
    const router = useRouter();

    const [toast, setToast] = useState<string | null>(null);
    const [folderOpen, setFolderOpen] = useState(false);

    const timeText = useMemo(() => {
        const d = new Date();
        const hh = d.getHours();
        const mm = String(d.getMinutes()).padStart(2, "0");
        const h12 = ((hh + 11) % 12) + 1;
        const ampm = hh >= 12 ? "PM" : "AM";
        return `${h12}:${mm} ${ampm}`;
    }, []);

    function tapApp(app: (typeof APPS)[number]) {
        if (app.locked) {
            setToast("Locked 🔒 (coming soon)");
            window.setTimeout(() => setToast(null), 1400);
            return;
        }
        router.push(`/app/${app.key}`);
    }

    function tapFolderDay(day: VDay, unlocked: boolean) {
        if (!unlocked) {
            // Keep it simple: close folder, then show toast (clear + readable)
            setFolderOpen(false);
            window.setTimeout(() => {
                setToast(`Locked 🔒 Opens ${formatUnlockLabel(day.unlockDate)}`);
                window.setTimeout(() => setToast(null), 1600);
            }, 180);
            return;
        }

        // Close folder then navigate (feels like iOS)
        setFolderOpen(false);
        window.setTimeout(() => {
            router.push(`/v/${day.key}`);
        }, 180);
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

            {/* Soft overlay for readability */}
            <div className="absolute inset-0 bg-[rgba(255,210,228,0.28)]" />

            {/* Status bar */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-5 text-[12px] text-white drop-shadow">
                <div className="font-semibold">{timeText}</div>
                <div className="flex items-center gap-2 opacity-95">
                    <span className="rounded-full bg-[rgba(0,0,0,0.18)] px-2 py-1">
                        Love OS
                    </span>
                    <span className="rounded-full bg-[rgba(0,0,0,0.18)] px-2 py-1">
                        Connected 💚
                    </span>
                </div>
            </div>

            {/* Widget / Note */}
            <div className="relative z-10 px-5 mt-5">
                <div className="rounded-[18px] bg-[rgba(255,255,255,0.22)] backdrop-blur-md border border-[rgba(255,255,255,0.30)] shadow-[0_18px_40px_rgba(0,0,0,0.20)] p-4">
                    <div className="text-[13px] font-semibold text-white drop-shadow">
                        Hi Renuka 💗
                    </div>
                    <div className="mt-1 text-[13px] leading-snug text-[rgba(255,255,255,0.92)] drop-shadow">
                        I miss you. I know I am not much creative, but I wanted to make you feel special. So, I made this little app just for you. I know, it's still in progress, but I'll complete it soon. Tap around…
                    </div>
                </div>
            </div>

            {/* ICON GRID (folder + apps all in one grid) */}
            <div className="relative z-10 px-7 mt-8">
                <div className="grid grid-cols-3 gap-x-7 gap-y-6">
                    {/* Folder tile */}
                    <button
                        onClick={() => setFolderOpen(true)}
                        className="select-none"
                        aria-label="Valentine’s Week folder"
                    >
                        <div className="mx-auto h-[72px] w-[72px] rounded-[20px] bg-[rgba(255,255,255,0.22)] backdrop-blur-md border border-[rgba(255,255,255,0.28)] shadow-[0_14px_30px_rgba(0,0,0,0.18)] transition-transform active:scale-[0.96] p-2">
                            <div className="grid grid-cols-2 gap-2 h-full w-full">
                                <div className="rounded-[10px] bg-[rgba(255,255,255,0.20)] flex items-center justify-center text-[16px] drop-shadow">
                                    🌹
                                </div>
                                <div className="rounded-[10px] bg-[rgba(255,255,255,0.20)] flex items-center justify-center text-[16px] drop-shadow">
                                    💍
                                </div>
                                <div className="rounded-[10px] bg-[rgba(255,255,255,0.20)] flex items-center justify-center text-[16px] drop-shadow">
                                    🍫
                                </div>
                                <div className="rounded-[10px] bg-[rgba(255,255,255,0.20)] flex items-center justify-center text-[16px] drop-shadow">
                                    ❤️
                                </div>
                            </div>
                        </div>

                        <div className="mt-2 text-center text-[12px] font-semibold text-white drop-shadow">
                            Valentine’s
                        </div>
                    </button>

                    {/* App tiles */}
                    {APPS.map((app) => (
                        <button
                            key={app.key}
                            onClick={() => tapApp(app)}
                            className="select-none"
                            aria-label={app.label}
                        >
                            <div
                                className={[
                                    "mx-auto h-[72px] w-[72px] rounded-[20px]",
                                    "bg-[rgba(255,255,255,0.22)] backdrop-blur-md",
                                    "border border-[rgba(255,255,255,0.28)]",
                                    "shadow-[0_14px_30px_rgba(0,0,0,0.18)]",
                                    "flex items-center justify-center text-[30px]",
                                    "transition-transform active:scale-[0.96]",
                                    app.locked ? "opacity-70" : "opacity-100",
                                ].join(" ")}
                            >
                                <span className="drop-shadow">{app.emoji}</span>
                            </div>

                            <div className="mt-2 text-center text-[12px] font-semibold text-white drop-shadow">
                                {app.label}
                                {app.locked ? " 🔒" : ""}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Dock (bottom) */}
            <div className="mt-auto px-6 pb-6 z-10">
                <div className="rounded-[26px] bg-[rgba(0,0,0,0.18)] backdrop-blur-md border border-[rgba(255,255,255,0.22)] px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                    <div className="flex items-center justify-between text-xs text-[rgba(255,255,255,0.92)]">
                        <span>Battery: 100% Love</span>
                        <span>v1.0</span>
                    </div>
                </div>
            </div>

            {/* Folder modal */}
            <ValentinesFolderModal
                open={folderOpen}
                onClose={() => setFolderOpen(false)}
                onOpenDay={(day) => {
                    setFolderOpen(false);
                    window.setTimeout(() => {
                        router.push(`/v/${day.key}`);
                    }, 180);
                }}
            />


            {/* Toast (hide while folder is open to avoid blur confusion) */}
            {toast && !folderOpen && (
                <div className="absolute left-1/2 top-20 z-20 -translate-x-1/2 rounded-full bg-[rgba(0,0,0,0.50)] px-4 py-2 text-[12px] text-white backdrop-blur-md shadow-lg">
                    {toast}
                </div>
            )}
        </div>
    );
}
