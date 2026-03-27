"use client";
import React from "react";
import { motion } from "motion/react";

const grad1 = {
  initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
  animate: {
    x1: ["0%", "0%", "200%"],
    x2: ["0%", "0%", "180%"],
    y1: ["80%", "0%", "0%"],
    y2: ["100%", "20%", "20%"],
  },
};

const grad2 = {
  initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
  animate: {
    x1: ["20%", "100%", "100%"],
    x2: ["0%", "90%", "90%"],
    y1: ["80%", "80%", "-20%"],
    y2: ["100%", "100%", "0%"],
  },
};

const grad3 = {
  initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
  animate: {
    x1: ["20%", "100%", "100%"],
    x2: ["0%", "90%", "90%"],
    y1: ["80%", "80%", "-20%"],
    y2: ["100%", "100%", "0%"],
  },
};

const grad4 = {
  initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
  animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
};

const grad5 = {
  initial: { x1: "-40%", x2: "-10%", y1: "0%", y2: "20%" },
  animate: {
    x1: ["40%", "0%", "0%"],
    x2: ["10%", "0%", "0%"],
    y1: ["0%", "0%", "180%"],
    y2: ["20%", "20%", "200%"],
  },
};

export const PulseBeams = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      <PulseBeamsSVG />
    </div>
  );
};

export const PulseBeamsSVG = () => {
  return (
    <svg
      width="858"
      height="434"
      viewBox="0 0 858 434"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex shrink-0 w-full h-full opacity-60"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Static path tracks */}
      <path
        d="M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5"
        stroke="rgba(97,55,209,0.12)"
      />
      <path
        d="M568 200H841C846.523 200 851 195.523 851 190V40"
        stroke="rgba(97,55,209,0.12)"
      />
      <path
        d="M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5"
        stroke="rgba(97,55,209,0.12)"
      />
      <path
        d="M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427"
        stroke="rgba(97,55,209,0.12)"
      />
      <path
        d="M380 168V17C380 11.4772 384.477 7 390 7H414"
        stroke="rgba(97,55,209,0.12)"
      />

      {/* Gradient animated beams */}
      <path
        d="M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5"
        stroke="url(#pulse-grad1)"
        strokeWidth="1.5"
      />
      <path
        d="M568 200H841C846.523 200 851 195.523 851 190V40"
        stroke="url(#pulse-grad2)"
        strokeWidth="1.5"
      />
      <path
        d="M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5"
        stroke="url(#pulse-grad3)"
        strokeWidth="1.5"
      />
      <path
        d="M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427"
        stroke="url(#pulse-grad4)"
        strokeWidth="1.5"
      />
      <path
        d="M380 168V17C380 11.4772 384.477 7 390 7H414"
        stroke="url(#pulse-grad5)"
        strokeWidth="1.5"
      />

      <defs>
        <motion.linearGradient
          variants={grad5}
          animate="animate"
          initial="initial"
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            repeatDelay: 2,
            delay: 0.5,
          }}
          id="pulse-grad5"
        >
          <GradientColors />
        </motion.linearGradient>
        <motion.linearGradient
          variants={grad1}
          animate="animate"
          initial="initial"
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            repeatDelay: 2,
            delay: 1.2,
          }}
          id="pulse-grad1"
        >
          <GradientColors />
        </motion.linearGradient>
        <motion.linearGradient
          variants={grad2}
          animate="animate"
          initial="initial"
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            repeatDelay: 2,
            delay: 0.8,
          }}
          id="pulse-grad2"
        >
          <GradientColors />
        </motion.linearGradient>
        <motion.linearGradient
          variants={grad3}
          animate="animate"
          initial="initial"
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            repeatDelay: 2,
            delay: 1.5,
          }}
          id="pulse-grad3"
        >
          <GradientColors />
        </motion.linearGradient>
        <motion.linearGradient
          variants={grad4}
          animate="animate"
          initial="initial"
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            repeatDelay: 2,
            delay: 0.3,
          }}
          id="pulse-grad4"
        >
          <GradientColors />
        </motion.linearGradient>
      </defs>

      {/* Endpoint dots */}
      <circle cx="851" cy="34" r="6.5" fill="rgba(97,55,209,0.25)" stroke="rgba(97,55,209,0.4)" />
      <circle cx="770" cy="427" r="6.5" fill="rgba(97,55,209,0.25)" stroke="rgba(97,55,209,0.4)" />
      <circle cx="142" cy="427" r="6.5" fill="rgba(97,55,209,0.25)" stroke="rgba(97,55,209,0.4)" />
      <circle cx="6.5" cy="398.5" r="6" fill="rgba(97,55,209,0.25)" stroke="rgba(97,55,209,0.4)" />
      <circle cx="420.5" cy="6.5" r="6" fill="rgba(97,55,209,0.25)" stroke="rgba(97,55,209,0.4)" />
    </svg>
  );
};

const GradientColors = () => {
  return (
    <>
      <stop stopColor="#6d3bef" stopOpacity="0" />
      <stop stopColor="#6d3bef" />
      <stop offset="0.325" stopColor="#a78bfa" />
      <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
    </>
  );
};

export default PulseBeams;
