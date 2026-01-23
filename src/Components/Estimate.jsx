import { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';

export default function Estimate() {
  const [amount, setAmount] = useState(2140);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("DZD");
  const [todayParallel, setTodayParallel] = useState(0);
  const [history, setHistory] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasConverted, setHasConverted] = useState(false);

  // Fetch depuis le backend
  const fetchData = () => {
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    fetch(`${backendUrl}/?currency=EUR`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setTodayParallel(data.today_parallel);

          const past = data.history.map((d) => ({
            day: new Date(d.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
            rate: d.eur_dzd_parallel,
            type: "history",
          }));

          const future = data.forecast_30_days.map((d) => ({
            day: new Date(d.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
            rate: d.eur_dzd_parallel_forecast,
            type: "forecast",
          }));

          setHistory([...past, ...future]);
        }
      })
      .catch((err) => console.error("Erreur fetch forecast:", err));
  };

  const handleContinue = () => {
    setHasConverted(true);
    fetchData();
  };

  const rate = todayParallel || 1;
  const converted = to === "DZD" ? amount * rate : amount / rate;

  const inverse = () => {
    setFrom(to);
    setTo(from);
  };

  const minPoint = useMemo(
    () =>
      history.reduce(
        (a, b) => (a.rate < b.rate ? a : b),
        { rate: Infinity, day: "" }
      ),
    [history]
  );

  const maxPoint = useMemo(
    () =>
      history.reduce(
        (a, b) => (a.rate > b.rate ? a : b),
        { rate: -Infinity, day: "" }
      ),
    [history]
  );

  // Pagination pour forecast
  const forecastData = history.filter((d) => d.type === "forecast");
  const itemsPerPage = 6;
  const totalPages = Math.ceil(forecastData.length / itemsPerPage);
  const paginatedData = forecastData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        {/* CONVERTER SECTION */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Currency Converter
          </h2>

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

            <button
              onClick={inverse}
              className="px-4 text-[#0B5D1E] font-bold text-xl hover:bg-gray-50 rounded-lg transition"
            >
              ⇅
            </button>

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

          <button 
            onClick={handleContinue}
            className="w-full mt-6 bg-[#0B5D1E] text-white py-3 rounded-xl font-medium hover:bg-[#0a4d19] transition"
          >
            Continue
          </button>
        </div>

        {/* CHART SECTION */}
        {hasConverted && (
        <div className="mt-12 border-t pt-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">
                {from} → {to}
              </p>
              <p className="text-4xl font-bold text-gray-800">
                {todayParallel.toFixed(2)}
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
              <LineChart
                data={history}
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#B91C1C"
                  strokeWidth={3}
                  dot={false}
                  data={history.filter((h) => h.type === "history")}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#0B5D1E"
                  strokeWidth={3}
                  dot={false}
                  strokeDasharray="5 5"
                  data={history.filter((h) => h.type === "forecast")}
                />
                <XAxis dataKey="day" stroke="#9CA3AF" tickLine={false} />
                <YAxis 
                  stroke="#9CA3AF" 
                  tickLine={false} 
                  axisLine={false}
                  domain={['dataMin - 5', 'dataMax + 5']}
                  tickCount={8}
                />
                <Tooltip />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* FORECAST TABLE WITH PAGINATION */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Next 30 days forecast</h3>
              <div className="text-sm text-gray-500">
                Page {currentPage + 1} of {totalPages}
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <div className="grid grid-cols-3 bg-gradient-to-r from-[#0B5D1E] to-[#0a4d19] text-white px-4 py-3 font-medium text-sm">
                <span>Date</span>
                <span>Rate</span>
                <span className="text-right">Change</span>
              </div>

              <div className="divide-y">
                {paginatedData.map((d, i) => {
                  const globalIndex = currentPage * itemsPerPage + i;
                  const prev = forecastData[globalIndex - 1];
                  const diff = prev ? d.rate - prev.rate : 0;
                  const isPositive = diff > 0;

                  return (
                    <div
                      key={d.day + i}
                      className="grid grid-cols-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-gray-600 font-medium">{d.day}</span>
                      <span className="font-semibold text-gray-900">
                        {d.rate.toFixed(4)}
                      </span>
                      <div className="text-right">
                        {globalIndex > 0 && (
                          <span
                            className={`inline-flex items-center gap-1 text-sm font-medium ${
                              isPositive ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {isPositive ? (
                              <TrendingUp size={14} />
                            ) : (
                              <TrendingDown size={14} />
                            )}
                            {isPositive ? "+" : ""}
                            {diff.toFixed(4)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PAGINATION CONTROLS */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={prevPage}
                disabled={currentPage === 0}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                  currentPage === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`w-10 h-10 rounded-lg font-medium transition ${
                      currentPage === i
                        ? "bg-[#0B5D1E] text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage === totalPages - 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
                  currentPage === totalPages - 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}