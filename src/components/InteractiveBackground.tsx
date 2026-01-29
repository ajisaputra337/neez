"use client";

import { useEffect, useState } from "react";
import { useMotionValue, useSpring, m } from "framer-motion";

export default function InteractiveBackground() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [isMobile, setIsMobile] = useState(false);

    const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
    const animatedX = useSpring(mouseX, springConfig);
    const animatedY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);

        const handleMouseMove = (e: MouseEvent) => {
            if (window.innerWidth >= 768) {
                mouseX.set(e.clientX);
                mouseY.set(e.clientY);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [mouseX, mouseY]);

    if (isMobile) return null;

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            <m.div
                style={{
                    x: animatedX,
                    y: animatedY,
                }}
                className="absolute w-[600px] h-[600px] bg-red-600/20 blur-[120px] rounded-full translate-x-[-50%] translate-y-[-50%] will-change-transform"
            />
        </div>
    );
}
