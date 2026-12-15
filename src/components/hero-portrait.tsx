"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function PortraitImage({
  hasPortrait,
  sizes = "(max-width: 700px) 80vw, 40vw",
}: {
  hasPortrait: boolean;
  sizes?: string;
}) {
  const [imageMissing, setImageMissing] = useState(!hasPortrait);

  if (!hasPortrait || imageMissing) {
    return (
      <div className="portrait-fallback" aria-label="Portrait image coming soon" role="img">
        <span className="fallback-initials">AA</span>
        <span className="fallback-caption">Portrait<br />coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src="/portrait.jpg"
      alt="Portrait of Abubakar Abdulbasit"
      fill
      priority
      sizes={sizes}
      className="portrait-image"
      onError={() => setImageMissing(true)}
    />
  );
}

export function HeroPortrait({ hasPortrait }: { hasPortrait: boolean }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.7 };
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), springConfig);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className="portrait-stage" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <motion.div
        className="portrait-frame"
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
      >
        <div className="portrait-inner">
          <PortraitImage hasPortrait={hasPortrait} />
          <div className="portrait-shade" />
          <div className="portrait-caption">
            <span>Abdulbasit Abubakar</span>
            <span>Independent practice <ArrowUpRight size={13} /></span>
          </div>
        </div>
      </motion.div>
      <motion.span className="discipline-tag tag-design" animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        Digital design
      </motion.span>
      <motion.span className="discipline-tag tag-strategy" animate={{ y: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        Career strategy
      </motion.span>
      <span className="portrait-index">01 — 02</span>
    </div>
  );
}
