import React from "react";
import { motion } from "framer-motion";

import logoImage from "../assets/logo.svg";
import gridBg from "../assets/grid-bg.png";

import icon1 from "../assets/icon-1.png";
import icon2 from "../assets/icon-2.png";
import icon3 from "../assets/icon-3.png";
import icon4 from "../assets/icon-4.png";
import playIcon from "../assets/play-icon.png";

const floatingIcons = [
  {
    image: icon1,
    position: "top-[18%] left-[34%]",
    delay: 0,
  },
  {
    image: icon2,
    position: "top-[18%] right-[34%]",
    delay: 0.2,
  },
  {
    image: icon3,
    position: "top-[40%] left-[28%]",
    delay: 0.4,
  },
  {
    image: icon4,
    position: "top-[40%] right-[28%]",
    delay: 0.6,
  },
];

const HeroPositioning = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f7f7f3]">
      {/* Top Bar */}
      <div className="w-full bg-[#c9f43f] py-3 text-center text-sm font-medium text-black">
        ⓘ Positioning and GTM for B2B SaaS/AI-native | Trusted by founders and
        product teams across the US
      </div>

      {/* Grid Background */}
      <div
        className="absolute inset-0 bg-no-repeat bg-contain opacity-70"
        style={{
          backgroundImage: `url(${gridBg})`,
        }}
      />

      {/* Logo */}
      <div className="relative z-10 px-8 pt-8">
        <img src={logoImage} alt="Logo" className="h-10 object-contain" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center pt-10">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 rounded-full border border-green-300 bg-white/70 px-6 py-2 text-sm text-gray-700 shadow-sm backdrop-blur-md"
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500"></span>
          Amazon Vendors & FBA Sellers, You're Leaving 1–3% of Revenue
          Unclaimed Every Month.
        </motion.div>

        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: item.delay,
            }}
            className={`absolute ${item.position} hidden md:flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md`}
          >
            <img src={item.image} alt="" className="h-7 w-7 object-contain" />
          </motion.div>
        ))}

        {/* Center Glow */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="relative mb-16 flex h-40 w-40 items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full bg-green-300/10" />
          <div className="absolute h-56 w-56 rounded-full bg-green-400/10" />
          <div className="absolute h-40 w-40 rounded-full bg-green-500/20" />

          <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-lime-300 to-green-600 shadow-[0_0_60px_rgba(90,255,0,0.45)]">
            <div className="h-8 w-8 rounded-md border-2 border-black bg-[#c8f243] shadow-md" />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl text-4xl font-bold leading-tight text-black md:text-7xl"
        >
          Your Pipeline Problem Isn't Sales.
          <br />
          It's Your{" "}
          <span className="text-green-500">
            Positioning.
          </span>
        </motion.h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl text-lg text-gray-600">
          You have a product that works. But buyers do not get it fast enough,
          sales cycles drag, and revenue stays flat. GoPMM Now diagnoses
          exactly where your positioning is costing you deals, then fixes it
          across your homepage, deck, and sales motion.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col gap-4 md:flex-row">
          <button className="rounded-full bg-black px-10 py-5 text-lg font-medium text-white transition hover:scale-105">
            Book a Strategy Call
          </button>

          <button className="flex items-center gap-3 rounded-full border border-black px-8 py-5 text-lg font-medium text-black transition hover:scale-105">
            <img src={playIcon} alt="" className="h-8 w-8" />
            Watch: Why SaaS messaging fails (3 min)
          </button>
        </div>

        {/* Bottom Notes */}
        <div className="mt-8 flex flex-col gap-3 text-sm text-gray-500 md:flex-row md:gap-8">
          <span>✓ Free 30-min strategy call</span>
          <span>✓ No fluff, no pitch. Just a diagnosis.</span>
        </div>
      </div>
    </section>
  );
};

export default HeroPositioning;