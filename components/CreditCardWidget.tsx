"use client";
import { motion } from "framer-motion";
import { useState } from "react";

interface CreditCardProps {
  holder: string;
  number: string;
  expiry: string;
  balanceCents: number;
  currency?: string;
  theme?: "blue" | "black" | "gold";
}

export default function CreditCardWidget({
  holder,
  number,
  expiry,
  balanceCents,
  currency = "CAD",
  theme = "blue"
}: CreditCardProps) {
  const [flipped, setFlipped] = useState(false);
  const balance = (balanceCents / 100).toLocaleString("en-CA", {
    style: "currency",
    currency
  });

  const gradients = {
    blue: "linear-gradient(135deg,#0B5FFF,#5CC4FF)",
    black: "linear-gradient(135deg,#1E1E1E,#444)",
    gold: "linear-gradient(135deg,#D4AF37,#F7E27D)"
  };

  return (
    <div
      className="relative w-80 h-48 cursor-pointer perspective"
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="absolute w-full h-full rounded-2xl shadow-lg text-white"
        style={{
          background: gradients[theme],
          transformStyle: "preserve-3d"
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Front */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between backface-hidden">
          <div className="flex justify-between items-center">
            <div className="text-sm opacity-80">ARKF</div>
            <div className="bg-white/30 h-6 w-8 rounded-sm"></div>
          </div>
          <div>
            <div className="font-mono text-lg tracking-widest mb-1">
              {number.replace(/\d{4}(?=.)/g, "$& ")}
            </div>
            <div className="flex justify-between text-xs text-white/80">
              <div>
                <div>Cardholder</div>
                <div className="text-white font-semibold">{holder}</div>
              </div>
              <div>
                <div>Expires</div>
                <div className="text-white font-semibold">{expiry}</div>
              </div>
            </div>
          </div>
          <div className="text-right text-lg font-bold">{balance}</div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 p-5 flex flex-col justify-between text-white rounded-2xl backface-hidden"
          style={{ transform: "rotateY(180deg)", background: gradients[theme] }}
        >
          <div className="bg-black/60 h-8 w-full mb-3 rounded-sm"></div>
          <div className="flex justify-end">
            <div className="bg-white text-black px-3 py-1 rounded text-xs font-mono">
              CVV: *** 
            </div>
          </div>
          <div className="text-xs opacity-80 text-center">
            © 2025 ARKF Neobank — Tap to flip
          </div>
        </div>
      </motion.div>
    </div>
  );
}
