// components/AppScreenShell.tsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AppScreenShell({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [phase, setPhase] = useState<"enter" | "idle" | "exit">("enter");

    useEffect(() => {
        const t = window.setTimeout(() => setPhase("idle"), 20);
        return () => window.clearTimeout(t);
    }, []);

    function goBack() {
        setPhase("exit");
        window.setTimeout(() => router.push("/"), 160);
    }

    return (
        <div className="relative h-full w-full">
            {/* Wallpaper */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: "url(/wallpaper.png)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />
            {/* Dim/blur for app screens */}
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.18)]" />
            <div className="absolute inset-0 backdrop-blur-sm" />

            {/* Transition container */}
            <div
                className={[
                    "relative z-10 h-full w-full",
                    "transition-all duration-200 ease-out",
                    phase === "enter" && "opacity-0 scale-[0.98]",
                    phase === "idle" && "opacity-100 scale-100",
                    phase === "exit" && "opacity-0 scale-[0.98]",
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                {/* Top bar */}
                <div className="px-5 pt-5">
                    <div className="flex items-center justify-between text-white drop-shadow">
                        <button
                            onClick={goBack}
                            className="rounded-full bg-[rgba(0,0,0,0.25)] px-3 py-2 text-xs backdrop-blur-md border border-[rgba(255,255,255,0.18)]"
                        >
                            ← Home
                        </button>

                        <div className="text-xs font-semibold bg-[rgba(0,0,0,0.25)] px-3 py-2 rounded-full backdrop-blur-md border border-[rgba(255,255,255,0.18)]">
                            {title}
                        </div>

                        <div className="w-[62px]" />
                    </div>
                </div>

                {/* Content */}
                <div className="px-5 pt-5 pb-6 h-[calc(100%-64px)] overflow-auto">
                    <div className="rounded-[22px] bg-[rgba(255,255,255,0.16)] backdrop-blur-md border border-[rgba(255,255,255,0.22)] shadow-[0_18px_45px_rgba(0,0,0,0.25)] p-5">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
