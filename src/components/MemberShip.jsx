"use client";

import React, { useState } from "react";

const MemberShip = () => {
  const [selectedAmount, setSelectedAmount] = useState(25);

  const cardAmounts = [10, 25, 50, 100];

  return (
    <section className="w-full py-20 px-4 transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* --- Header --- */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">
            Share the Joy of Reading
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Choose a digital gift card amount and send it instantly to your
            favorite bookworm.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
          {/* --- Left: Gift Card Preview --- */}
          <div className="w-full max-w-md group">
            <div
              className={`relative aspect-[1.6/1] w-full rounded-3xl p-8 overflow-hidden transition-all duration-500 shadow-2xl bg-gradient-to-br bg-[#0F172B] ${
                selectedAmount >= 50
                  ? "shadow-purple-500/50 scale-105"
                  : "shadow-indigo-500/40"
              }`}
            >
              {/* Glass Effect Overlay */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>

              {/* Card Content */}
              <div className="relative h-full flex flex-col justify-between text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs uppercase font-bold tracking-[0.2em] opacity-80">
                      Digital Gift Card
                    </p>
                    <h3 className="text-xl font-black mt-1 tracking-tight">
                      E-BOOK VOUCHER
                    </h3>
                  </div>
                  <span className="text-3xl font-bold italic">LIBRA</span>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase font-bold opacity-60">
                      Card Value
                    </p>
                    <p className="text-4xl font-black">${selectedAmount}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30">
                    <span className="text-xl">🎁</span>
                  </div>
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            </div>
          </div>

          {/* --- Right: Selection Form --- */}
          <div className="w-full max-w-md space-y-8">
            <div>
              <label className="block text-sm font-black uppercase tracking-widest text-slate-400 mb-4">
                1. Select Amount
              </label>
              <div className="grid grid-cols-4 gap-3">
                {cardAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedAmount(amount)}
                    className={`py-4 rounded-2xl font-bold transition-all border-2 ${
                      selectedAmount === amount
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200"
                        : "bg-transparent border-slate-100 dark:border-slate-800 text-slate-500 hover:border-indigo-300"
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-400">
                2. Recipient Details
              </label>
              <input
                type="email"
                placeholder="Recipient's Email Address"
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
              />
              <textarea
                placeholder="Write a sweet message..."
                rows="3"
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all"
              ></textarea>
            </div>

            <button className="w-full py-5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest shadow-2xl hover:opacity-90 transition-all active:scale-95">
              Purchase Gift Card
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberShip;
