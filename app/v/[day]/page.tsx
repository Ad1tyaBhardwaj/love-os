// app/v/[day]/page.tsx
"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import AppScreenShell from "../../../components/AppScreenShell";
import {
    VALENTINES_WEEK_2026,
    isUnlocked,
    formatUnlockLabel,
} from "../../../lib/valentinesWeek";
import { VDAY_CONTENT } from "../../../lib/vdayContent";

function normalize(raw: string) {
    return decodeURIComponent(raw).toLowerCase().trim();
}

export default function Page() {
    const pathname = usePathname();
    const [answered, setAnswered] = useState(false);

    const raw = useMemo(() => {
        const part = pathname.split("/").filter(Boolean).pop() || "";
        return normalize(part);
    }, [pathname]);

    const day = useMemo(() => {
        // exact match key
        let found = VALENTINES_WEEK_2026.find((d) => d.key === raw);
        if (found) return found;

        // fallback for common variations
        if (raw.includes("valentin"))
            return VALENTINES_WEEK_2026.find((d) => d.key === "valentine");
        return VALENTINES_WEEK_2026.find((d) => raw.includes(d.key));
    }, [raw]);

    if (!day) {
        return (
            <AppScreenShell title="Valentine Week 💗">
                <div className="text-white">
                    <div className="text-lg font-bold drop-shadow">Not found</div>
                    <div className="mt-2 text-sm text-white/90">
                        Unknown day: <span className="font-semibold">{raw}</span>
                    </div>
                </div>
            </AppScreenShell>
        );
    }

    const unlocked = isUnlocked(day.unlockDate);

    if (!unlocked) {
        return (
            <AppScreenShell title={`${day.name} ${day.emoji}`}>
                <div className="text-white">
                    <div className="text-lg font-bold drop-shadow">Locked 🔒</div>
                    <div className="mt-2 text-sm text-white/90">
                        Opens on{" "}
                        <span className="font-semibold">
                            {formatUnlockLabel(day.unlockDate)}
                        </span>
                        .
                    </div>
                </div>
            </AppScreenShell>
        );
    }

    const content = VDAY_CONTENT[day.key] || {
        title: `${day.name} ${day.emoji}`,
        body: "Content coming soon 💗",
    };

    return (
        <AppScreenShell title={content.title}>
            <div className="text-white">
                <div className="text-lg font-bold drop-shadow">{content.title}</div>

                {/* IMPORTANT: this makes multiline text actually look like paragraphs */}
                <div className="mt-4 rounded-[18px] bg-[rgba(0,0,0,0.18)] border border-[rgba(255,255,255,0.18)] p-4 backdrop-blur-md">
                    <div className="whitespace-pre-line text-[14px] text-white/95">
                        {content.body}
                    </div>
                </div>

                {/* Propose CTA (only if content has button) */}
                {content.button && content.result && (
                    <div className="mt-4">
                        {!answered ? (
                            <button
                                onClick={() => setAnswered(true)}
                                className="w-full rounded-[18px] bg-[rgba(255,255,255,0.18)] border border-[rgba(255,255,255,0.22)] py-3 text-sm font-semibold backdrop-blur-md active:scale-[0.99]"
                            >
                                {content.button}
                            </button>
                        ) : (
                            <div className="mt-4 rounded-[18px] bg-[rgba(255,255,255,0.16)] border border-[rgba(255,255,255,0.22)] p-4 backdrop-blur-md">
                                <div className="text-[14px] font-semibold text-white drop-shadow">
                                    {content.result}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AppScreenShell>
    );
}
