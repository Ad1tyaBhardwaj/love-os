// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import LoveOSHome from "@/components/LoveOSHome";
import LockScreen from "@/components/LockScreen";

const LS_UNLOCK_KEY = "loveos_unlocked_v1";

export default function Page() {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      setUnlocked(localStorage.getItem(LS_UNLOCK_KEY) === "1");
    } catch {
      setUnlocked(false);
    } finally {
      setReady(true);
    }
  }, []);

  if (!ready) return null;

  if (!unlocked) {
    return (
      <LockScreen
        onUnlocked={() => {
          setUnlocked(true);
        }}
      />
    );
  }

  return <LoveOSHome />;
}
