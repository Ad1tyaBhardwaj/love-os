// components/ValentinesFolderModal.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    VALENTINES_WEEK_2026,
    formatUnlockLabel,
    isUnlocked,
    type VDay,
} from "../lib/valentinesWeek";

export default function ValentinesFolderModal({
    open,
    onClose,
    onOpenDay, // only called when unlocked
}: {
    open: boolean;
    onClose: () => void;
    onOpenDay: (day: VDay) => void;
}) {
    const [phase, setPhase] = useState<"enter" | "idle" | "exit">("enter");
    const [hint, setHint] = useState<string>("Tap a day 💗");

    useEffect(() => {
        if (!open) return;
        setHint("Tap a day 💗"); // reset when opening
        setPhase("enter");
        const t = window.setTimeout(() => setPhase("idle"), 20);
        return () => window.clearTimeout(t);
    }, [open]);

    function closeWithAnim() {
        setPhase("exit");
        window.setTimeout(() => {
            setHint("Tap a day 💗"); // reset on close
            onClose();
        }, 160);
    }

    const days = useMemo(() => VALENTINES_WEEK_2026, []);

    if (!open) return null;

    return (
        <div className="absolute inset-0 z-30">
            {/* Backdrop */}
            <button
                aria-label="Close folder"
                onClick={closeWithAnim}
                className="absolute inset-0 bg-[rgba(0,0,0,0.35)] backdrop-blur-sm"
            />

            {/* Folder panel */}
            <div
                className={[
                    "absolute left-1/2 top-[140px] -translate-x-1/2",
                    "w-[88%] max-w-[320px]",
                    "rounded-[26px]",
                    "bg-[rgba(255,255,255,0.22)] backdrop-blur-md",
                    "border border-[rgba(255,255,255,0.28)]",
                    "shadow-[0_28px_70px_rgba(0,0,0,0.35)]",
                    "p-4",
                    "transition-all duration-200 ease-out",
                    phase === "enter" && "opacity-0 scale-[0.96]",
                    phase === "idle" && "opacity-100 scale-100",
                    phase === "exit" && "opacity-0 scale-[0.96]",
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                <div className="flex items-center justify-between px-1">
                    <div className="text-[13px] font-semibold text-white drop-shadow">
                        Valentine Week 💗
                    </div>
                    <button
                        onClick={closeWithAnim}
                        className="rounded-full bg-[rgba(0,0,0,0.25)] px-3 py-1 text-xs text-white border border-[rgba(255,255,255,0.18)] backdrop-blur-md"
                    >
                        Close
                    </button>
                </div>

                {/* Hint bar (always visible, fixed height = no layout jump) */}
                <div className="mt-3 h-[40px] rounded-[14px] bg-[rgba(0,0,0,0.28)] border border-[rgba(255,255,255,0.18)] px-3 flex items-center text-[12px] text-white backdrop-blur-md">
                    {hint}
                </div>

                {/* Grid */}
                <div className="mt-4 grid grid-cols-3 gap-x-4 gap-y-4">
                    {days.map((day) => {
                        const unlocked = isUnlocked(day.unlockDate);
                        return (
                            <button
                                key={day.key}
                                onClick={() => {
                                    if (!unlocked) {
                                        setHint(`🔒 ${day.name} opens ${formatUnlockLabel(day.unlockDate)}`);
                                        return; // DO NOT auto-hide
                                    }

                                    setHint(`✅ ${day.name} is open`);
                                    onOpenDay(day);
                                }}
                                className="select-none"
                                aria-label={day.name}
                            >
                                <div
                                    className={[
                                        "relative mx-auto h-[72px] w-[72px] rounded-[20px]",
                                        "bg-[rgba(255,255,255,0.20)] backdrop-blur-md",
                                        "border border-[rgba(255,255,255,0.24)]",
                                        "shadow-[0_14px_30px_rgba(0,0,0,0.22)]",
                                        "flex items-center justify-center text-[30px]",
                                        "transition-transform active:scale-[0.96]",
                                        unlocked ? "opacity-100" : "opacity-55",
                                    ].join(" ")}
                                >
                                    <span className="drop-shadow">{day.emoji}</span>

                                    {!unlocked && (
                                        <div className="absolute -right-2 -top-2 rounded-full bg-[rgba(0,0,0,0.35)] border border-[rgba(255,255,255,0.22)] px-2 py-1 text-[11px] text-white backdrop-blur-md">
                                            🔒
                                        </div>
                                    )}
                                </div>

                                <div className="mt-2 text-center text-[11px] font-semibold text-white drop-shadow">
                                    {day.name.split(" ")[0]}
                                </div>

                                <div className="mt-0.5 text-center text-[10px] text-[rgba(255,255,255,0.85)] drop-shadow">
                                    {unlocked ? "Open" : `Opens ${formatUnlockLabel(day.unlockDate)}`}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
