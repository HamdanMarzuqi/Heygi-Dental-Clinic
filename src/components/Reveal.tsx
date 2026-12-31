"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const offsets = { up: { y: 24 }, left: { x: -24 }, right: { x: 24 } };

type RevealProps = {
  children: ReactNode;
  as?: "div" | "figure" | "li" | "article" | "section" | "details" | "h2" | "p";
  className?: string;
  id?: string;
  role?: "group";
  "aria-label"?: string;
  "aria-labelledby"?: string;
  direction?: keyof typeof offsets;
  delay?: number;
};

export default function Reveal({
  as = "div",
  direction = "up",
  delay = 0,
  children,
  ...props
}: RevealProps) {
  const Tag = motion[as];
  const reduce = useReducedMotion();
  return (
    <Tag
      {...props}
      data-reveal=""
      initial={reduce ? false : { opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
