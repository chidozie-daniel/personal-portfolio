
"use client";

import { useEffect, useState } from "react";

const phrases = [
    "Exploring software engineering.",
    "Building for the web.",
    "Preparing for a career in cybersecurity.",
    "Learning defensive and offensive security.",
    "Learning through practical projects.",
    "Turning ideas into useful products.",
];

export function Typewriter() {
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [text, setText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentPhrase = phrases[phraseIndex];

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setText(currentPhrase);
            return;
        }

        let timeout: ReturnType<typeof setTimeout>;

        if (!deleting && text === currentPhrase) {
            timeout = setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && text === "") {
            setDeleting(false);
            setPhraseIndex((index) => (index + 1) % phrases.length);
            return;
        } else {
            timeout = setTimeout(
                () => {
                    setText(
                        currentPhrase.slice(
                            0,
                            text.length + (deleting ? -1 : 1)
                        )
                    );
                },
                deleting ? 35 : 65
            );
        }

        return () => clearTimeout(timeout);
    }, [text, deleting, phraseIndex]);

    return (
        <p className="text-muted-foreground text-sm sm:text-base">
            <span aria-hidden="true">{text}</span>
            <span
                aria-hidden="true"
                className="ml-1 inline-block h-4 w-px translate-y-0.5 bg-primary motion-safe:animate-pulse"
            />
            <span className="sr-only">{phrases[phraseIndex]}</span>
        </p>
    );
}
