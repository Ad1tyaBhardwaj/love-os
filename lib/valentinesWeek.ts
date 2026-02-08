// lib/valentinesWeek.ts

export type VDayKey =
    | "rose"
    | "propose"
    | "chocolate"
    | "teddy"
    | "promise"
    | "hug"
    | "kiss"
    | "valentine";

export type VDay = {
    key: VDayKey;
    name: string;
    emoji: string;
    unlockDate: string; // YYYY-MM-DD (local date comparison)
};

export const VALENTINES_WEEK_2026: VDay[] = [
    { key: "rose", name: "Rose Day", emoji: "🌹", unlockDate: "2026-02-07" },
    { key: "propose", name: "Propose Day", emoji: "💍", unlockDate: "2026-02-08" },
    { key: "chocolate", name: "Chocolate Day", emoji: "🍫", unlockDate: "2026-02-09" },
    { key: "teddy", name: "Teddy Day", emoji: "🧸", unlockDate: "2026-02-10" },
    { key: "promise", name: "Promise Day", emoji: "🤝", unlockDate: "2026-02-11" },
    { key: "hug", name: "Hug Day", emoji: "🤗", unlockDate: "2026-02-12" },
    { key: "kiss", name: "Kiss Day", emoji: "💋", unlockDate: "2026-02-13" },
    { key: "valentine", name: "Valentine’s Day", emoji: "❤️", unlockDate: "2026-02-14" },
];

// local date YYYY-MM-DD (important: NOT UTC)
export function getLocalYMD(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

export function isUnlocked(unlockDateYMD: string, now = new Date()) {
    const today = getLocalYMD(now);
    // Lexicographic works because format is YYYY-MM-DD
    return today >= unlockDateYMD;
}

export function formatUnlockLabel(unlockDateYMD: string) {
    // Returns "Feb 12" style
    const [y, m, d] = unlockDateYMD.split("-").map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
