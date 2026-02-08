// components/PhoneFrame.tsx
import React from "react";

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-[360px] max-w-full">
            {/* Outer shell */}
            <div className="relative rounded-[42px] border-4 border-[rgba(60,20,40,0.25)] bg-[rgba(255,255,255,0.15)] shadow-2xl">
                {/* Notch-ish top */}
                <div className="absolute left-1/2 top-3 -translate-x-1/2 h-6 w-32 rounded-full bg-[rgba(60,20,40,0.12)]" />
                {/* Inner screen */}
                <div className="m-3 rounded-[34px] bg-black overflow-hidden">
                    <div className="h-[740px] sm:h-[780px]">{children}</div>
                </div>
            </div>

            {/* Little caption (optional) */}
            <div className="mt-3 text-center text-xs text-[rgba(60,20,40,0.55)]">
                Love OS — made with 💖
            </div>
        </div>
    );
}
