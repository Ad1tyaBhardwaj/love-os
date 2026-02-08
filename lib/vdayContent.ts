// lib/vdayContent.ts
import type { VDayKey } from "./valentinesWeek";

export type VDayContent = {
    title: string;
    body: string;
    button?: string;
    result?: string;
};

export const VDAY_CONTENT: Partial<Record<VDayKey, VDayContent>> = {
    rose: {
        title: "Rose Day 🌹",
        body: `Meri Batak 🌸

You know what’s funny?
You’re Golgappa, Bubu, Batak, Chotta Don, Bauni, Ghongha Hippo, Cody…
and still the same girl I miss every day.

This rose isn’t just for today.
It’s for all the days I couldn’t give you one in person.


NOTE: Time ki kami ke kaaran thodu thodu sa ChatGPT use kiya hai, but I'll write it all by myself once I get time 😭`,
    },

    propose: {
        title: "Propose Day 💍",
        body: `Hey Bubu 💗

Long distance is weird.
Screens, calls, waiting…
but somehow, you still feel closer than anyone else.

So I just want to ask you something —
not dramatically, not perfectly —
just honestly.

NOTE: Ye proper propose nhi kiya hai maine, but do look at those flowers that I brought to propose you in gurugram.`,
        button: "Will you be my Valentine?",
        result: "Send kitty pic to confirm ❤️",
    },

    chocolate: {
        title: "Chocolate Day 🍫",
        body: `Qack Quack 🍫

If I could, I’d send you a lifetime supply.
But tumko sugar ho gyi toh...nhi nhi, zaayd chocolate nahi khaate

Mujhe khaao, better rhega 😉

(And yes, aaj jo bhi hua, ussko bhool jaao. I agree meri galti thi, let's ignore that, and spend good time together. Ladai jhaagde mai kuch nhi rkha. Mujhe daanto, and baat khatam karo 😤)`,
    },

};
