import { useState, useEffect, useMemo } from "react";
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

export default function Estimate() {
  const [amount, setAmount] = useState(2140);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("DZD");
  const [history, setHistory] = useState([]); 

  useEffect(() => {
    const backendUrl = process.env.REACT_APP_BACKEND_URL; 

    fetch(`${backendUrl}/historical_euro`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((d) => ({
          day: new Date(d.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          rate: d.eur_dzd_parallel,
        }));
        setHistory(formatted);
      })
      .catch((err) => console.error("Erreur fetch historique:", err));
  }, []);

  const rate = mockRates[from] || 1;
  const converted = to === "DZD" ? amount * rate : amount / rate;

  const inverse = () => {
    setFrom(to);
    setTo(from);
  };

  const minPoint = useMemo(
    () => history.reduce((a, b) => (a.rate < b.rate ? a : b), { rate: Infinity }),
    [history]
  );

  const maxPoint = useMemo(
    () => history.reduce((a, b) => (a.rate > b.rate ? a : b), { rate: -Infinity }),
    [history]
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        
        {/* CONVERTER SECTION */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">Currency Converter</h2>

          <label className="text-sm text-gray-500">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full border rounded-lg px-4 py-3 mt-1 focus:outline-none focus:ring-2 focus:ring-[#0B5D1E]"
          />

          <div className="flex gap-3 mt-4">
            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="flex-1 border rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B5D1E]"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>DZD</option>
            </select>

            <button onClick={inverse} className="px-4 text-[#0B5D1E] font-bold text-xl hover:bg-gray-50 rounded-lg transition">⇅</button>

            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="flex-1 border rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B5D1E]"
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
            className="w-full border rounded-lg px-4 py-3 mt-1 bg-gray-50 font-semibold text-lg"
          />

          <button className="w-full mt-6 bg-[#0B5D1E] text-white py-3 rounded-xl font-medium hover:bg-[#0a4d19] transition">
            Continue
          </button>
        </div>

        {/* CHART SECTION */}
        <div className="mt-12 border-t pt-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">
                {from} → {to}
              </p>
              <p className="text-4xl font-bold text-gray-800">
                {history.length > 0 ? history.at(-1).rate.toFixed(2) : "-"}
              </p>
              <p className={`text-sm mt-1 ${history.length > 1 && ((history.at(-1).rate - history.at(-2).rate) / history.at(-2).rate) * 100 > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {history.length > 1
                  ? (((history.at(-1).rate - history.at(-2).rate) / history.at(-2).rate) * 100).toFixed(2) + "% this week"
                  : "-"}
              </p>
            </div>
            
            <div className="flex gap-6 text-sm">
              <div className="text-center">
                <div className="flex items-center gap-1 mb-1">
                  <span className="w-3 h-3 rounded-full bg-[#0B5D1E]"></span>
                  <span className="text-gray-500">Min</span>
                </div>
                <p className="font-semibold text-gray-800">
                  {minPoint.rate !== Infinity ? minPoint.rate.toFixed(2) : "-"}
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 mb-1">
                  <span className="w-3 h-3 rounded-full bg-[#D4AF37]"></span>
                  <span className="text-gray-500">Max</span>
                </div>
                <p className="font-semibold text-gray-800">
                  {maxPoint.rate !== -Infinity ? maxPoint.rate.toFixed(2) : "-"}
                </p>
              </div>
            </div>
          </div>

          <div className="h-72 bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-inner border border-gray-100">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B91C1C" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#B91C1C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[
                    (dataMin) => dataMin * 0.99,
                    (dataMax) => dataMax * 1.01,
                  ]}
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.98)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '10px',
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    padding: '8px 12px'
                  }}
                  labelStyle={{ fontWeight: 'bold', color: '#374151' }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#B91C1C"
                  strokeWidth={3}
                  dot={false}
                  fill="url(#colorRate)"
                  animationDuration={1200}
                />
                {history.length > 0 && minPoint.rate !== Infinity && (
                  <ReferenceDot 
                    x={minPoint.day} 
                    y={minPoint.rate} 
                    r={6} 
                    fill="#0B5D1E"
                    stroke="#fff"
                    strokeWidth={3}
                  />
                )}
                {history.length > 0 && maxPoint.rate !== -Infinity && (
                  <ReferenceDot 
                    x={maxPoint.day} 
                    y={maxPoint.rate} 
                    r={6} 
                    fill="#D4AF37"
                    stroke="#fff"
                    strokeWidth={3}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <p className="text-xs text-gray-400 mt-4 text-center">
            Unofficial market estimate
          </p>
        </div>

      </div>
    </section>
  );
}