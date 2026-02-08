// app/app/[slug]/page.tsx
"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import AppScreenShell from "../../../components/AppScreenShell";

function titleFor(slug: string) {
    switch (slug) {
        case "notes":
            return "Notes 💌";
        case "memories":
            return "Memories 🕰️";
        case "openwhen":
            return "Open When 📖";
        case "final":
            return "Final 💍";
        default:
            return "Love OS";
    }
}

export default function Page() {
    const pathname = usePathname(); // e.g. "/app/notes"
    const slug = useMemo(() => {
        const part = pathname.split("/").filter(Boolean).pop() || "";
        return decodeURIComponent(part).toLowerCase().trim();
    }, [pathname]);

    const title = useMemo(() => titleFor(slug), [slug]);

    return (
        <AppScreenShell title={title}>
            <div className="text-white">
                <div className="text-lg font-bold drop-shadow">{title}</div>
                <div className="mt-2 text-sm text-[rgba(255,255,255,0.92)]">
                    Screen coming soon 💗
                </div>
            </div>
        </AppScreenShell>
    );
}
