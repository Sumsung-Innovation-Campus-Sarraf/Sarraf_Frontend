import { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";

const mockRates = {
  USD: 250,
  EUR: 270,
};

const history = [
  { day: "Mar 18", rate: 0.743 },
  { day: "Mar 19", rate: 0.746 },
  { day: "Mar 20", rate: 0.748 },
  { day: "Mar 21", rate: 0.747 },
  { day: "Mar 22", rate: 0.749 },
];

export default function Estimate() {
  const [amount, setAmount] = useState(2140);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("DZD");

  const rate = mockRates[from] || 1;
  const converted = to === "DZD" ? amount * rate : amount / rate;

  const inverse = () => {
    setFrom(to);
    setTo(from);
  };

  const minPoint = useMemo(
    () => history.reduce((a, b) => (a.rate < b.rate ? a : b)),
    []
  );

  const maxPoint = useMemo(
    () => history.reduce((a, b) => (a.rate > b.rate ? a : b)),
    []
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* COLUMN 1 – CONVERTER */}
        <div>
          <h2 className="text-lg font-semibold mb-6">Currency Converter</h2>

          <label className="text-sm text-gray-500">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border rounded-lg px-4 py-3 mt-1"
          />

          <div className="flex gap-3 mt-4">
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="flex-1 border rounded-lg px-3 py-3"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>DZD</option>
            </select>

            <button
              onClick={inverse}
              className="px-3 text-[#0B5D1E] font-medium"
            >
              ⇅
            </button>

            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="flex-1 border rounded-lg px-3 py-3"
            >
              <option>DZD</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>

          <label className="text-sm text-gray-500 mt-4 block">Result</label>
          <input
            readOnly
            value={`${converted.toLocaleString()} ${to}`}
            className="w-full border rounded-lg px-4 py-3 mt-1 bg-gray-50"
          />

          <button className="w-full mt-6 bg-[#0B5D1E] text-white py-3 rounded-xl font-medium">
            Continue
          </button>
        </div>

        {/* COLUMN 2 – CURVE */}
        <div>
          <p className="text-sm text-gray-500">
            {from} → {to}
          </p>
          <p className="text-3xl font-semibold mb-1">{history.at(-1).rate}</p>
          <p className="text-xs text-red-500 mb-3">-0.44% this week</p>

          <div className="flex gap-4 text-xs mb-2">
            <span>Min: <b>{minPoint.rate}</b></span>
            <span>Max: <b>{maxPoint.rate}</b></span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="day" hide />
                <YAxis domain={[0.74, 0.75]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#B91C1C"
                  strokeWidth={2}
                  dot={false}
                />
                <ReferenceDot
                  x={minPoint.day}
                  y={minPoint.rate}
                  r={4}
                  fill="#0B5D1E"
                />
                <ReferenceDot
                  x={maxPoint.day}
                  y={maxPoint.rate}
                  r={4}
                  fill="#D4AF37"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* COLUMN 3 – TABLE */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Recent days</h3>

          <div className="border rounded-lg overflow-hidden text-sm">
            <div className="grid grid-cols-3 bg-gray-50 px-4 py-2 font-medium">
              <span>Date</span>
              <span>Rate</span>
              <span className="text-right">Δ</span>
            </div>

            {history.map((d, i) => {
              const prev = history[i - 1];
              const diff = prev ? d.rate - prev.rate : 0;

              return (
                <div
                  key={d.day}
                  className="grid grid-cols-3 px-4 py-2 border-t"
                >
                  <span className="text-gray-500">{d.day}</span>
                  <span>{d.rate}</span>
                  <span
                    className={`text-right font-medium ${
                      diff >= 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {diff >= 0 ? "▲" : "▼"} {Math.abs(diff).toFixed(4)}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-gray-400 mt-3">
            Unofficial market estimate
          </p>
        </div>

      </div>
    </section>
  );
}
