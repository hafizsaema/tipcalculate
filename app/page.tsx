"use client";

import { useState } from "react";

export default function Page() {
  const [bill, setBill] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [total, setTotal] = useState(0);

  const calculate = () => {
    const tip = bill * (tipPercent / 100);
    setTipTotal(tip);
    setTotal(bill + tip);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white w-105 p-8 rounded-2xl shadow-xl">

        <h1 className="text-2xl font-semibold text-center mb-8 text-slate-800">
          Tip Calculator
        </h1>

        {/* BILL */}
        <label className="text-sm text-slate-500">Bill Amount</label>
        <input
          type="number"
          placeholder="Enter amount"
          onChange={(e) => setBill(Number(e.target.value))}
          className="w-full mt-1 mb-6 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* TIP BUTTON */}
        <button
          onClick={() => setTipPercent(5)}
          className={`w-full mb-6 py-3 rounded-lg border transition
          ${tipPercent === 5
            ? "bg-blue-500 text-white"
            : "hover:bg-blue-50"}`}
        >
          Tip 5%
        </button>

        {/* CALCULATE */}
        <button
          onClick={calculate}
          className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition mb-8"
        >
          Calculate
        </button>

        {/* RESULT */}
        <div className="space-y-4">
          <div className="flex justify-between bg-slate-50 p-4 rounded-lg">
            <span className="text-slate-600">Tip Total</span>
            <span className="font-semibold">{tipTotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between bg-blue-50 p-4 rounded-lg">
            <span className="text-slate-700 font-semibold">
              Bill Total
            </span>
            <span className="text-lg font-bold">
              {total.toFixed(2)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
