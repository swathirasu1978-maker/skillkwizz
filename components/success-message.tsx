
"use client";

import { CheckCircle, PartyPopper } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-2xl bg-[#1a2b4a] border border-green-400/40 p-8 text-center text-white shadow-2xl">

        <div className="flex justify-center mb-4">
          <PartyPopper className="w-9 h-9 text-yellow-400" />
        </div>

        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-3">
          {title}
        </h2>

        <h3 className="text-xl text-green-300 mb-3">
          Thank You!
        </h3>

        <p className="text-gray-300 mb-8 leading-relaxed">
          {message}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="w-full px-8 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-semibold transition"
        >
          {buttonText}
        </button>

      </div>
    </div>
  );
}
