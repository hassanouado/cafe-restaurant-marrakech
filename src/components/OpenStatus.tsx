"use client";

import { useState, useEffect } from "react";
import { isOpen, getStatusText } from "@/utils/time";

export default function OpenStatus({ dict }: { dict: any }) {
    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setOpen(isOpen());
        const interval = setInterval(() => setOpen(isOpen()), 60000);
        return () => clearInterval(interval);
    }, []);

    if (!mounted) return null; // Avoid hydration mismatch

    return (
        <span style={{
            color: open ? "green" : "red",
            fontWeight: "bold",
            marginLeft: "0.5rem"
        }}>
            • {getStatusText(dict, open)}
        </span>
    );
}
