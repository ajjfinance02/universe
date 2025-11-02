"use client";
import { motion } from "framer-motion";
import React from 'react'

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
    <div className="relative w-64 h-1 bg-gray-200 overflow-hidden rounded-full">
      <motion.div
        className="absolute top-0 left-0 h-full bg-blue-500 rounded-full"
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ width: "50%" }}
      />
    </div>
    <p className="mt-4 text-gray-700 font-medium tracking-wide">
      Loading Mail Settings...
    </p>
  </div>
  )
}

export default Loader
