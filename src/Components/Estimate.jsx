import { useState, useMemo, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function Estimate() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("DZD");
  const [todayParallel, setTodayParallel] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasConverted, setHasConverted] = useState(false);
  const [forecastedValue, setForecastedValue] = useState(null);

  /* =============================
   * FETCH DATA
   * ============================= */
  const fetchData = async () => {
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    try {
      /* ========= EUR (UNCHANGED) ========= */
      if (from === "EUR") {
        const res = await fetch(`${backendUrl}/?currency=EUR`);
        const data = await res.json();

        if (data.status === "success") {
          setTodayParallel(data.today_parallel);
          
          // Store the actual forecasted value for Feb 28
          const lastForecast = data.forecast_30_days[data.forecast_30_days.length - 1];
          setForecastedValue(lastForecast?.eur_dzd_parallel_forecast || null);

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
        return;
      }

      /* ========= USD (FIXED) ========= */
      if (from === "USD") {
        // History
        const historyRes = await fetch(
          `${backendUrl}/usd/history?days=30&rate_type=parallel`
        );
        const historyData = await historyRes.json();

        // Forecast (today)
        const forecastRes = await fetch(`${backendUrl}/usd/forecast`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const forecastData = await forecastRes.json();

        if (!historyData.success || !forecastData.success) return;

        const todayRate = 
          typeof forecastData.current_rate === "number"
            ? forecastData.current_rate
            : typeof forecastData.forecast === "number"
            ? forecastData.forecast
            : 243; // Fallback to default

        setTodayParallel(todayRate);
        
        // Store the forecasted value for Feb 28
        setForecastedValue(todayRate);

        const past = historyData.data.map((d) => ({
          day: new Date(d.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          rate: d.usd_dzd_parallel,
          type: "history",
        }));

        // Calculate trend from historical data
        const historicalRates = past.filter(d => d.rate).map(d => d.rate);
        let trend = 0;
        
        if (historicalRates.length >= 2) {
          // Calculate average daily change
          const changes = [];
          for (let i = 1; i < historicalRates.length; i++) {
            changes.push(historicalRates[i] - historicalRates[i - 1]);
          }
          trend = changes.reduce((sum, change) => sum + change, 0) / changes.length;
        }

        // Get the last historical rate
        const lastHistoricalRate = historicalRates.length > 0 
          ? historicalRates[historicalRates.length - 1] 
          : todayRate;

        const today = new Date();
        const future = Array.from({ length: 30 }, (_, i) => {
          const date = new Date(today);
          date.setDate(today.getDate() + i + 1);

          // Calculate forecasted rate: start from last historical rate or today's rate
          // and apply the trend linearly
          const baseRate = lastHistoricalRate || todayRate;
          const forecastRate = i === 29 ? todayRate : baseRate + (trend * (i + 1));

          return {
            day: date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
            rate: forecastRate,
            type: "forecast",
          };
        });

        // Ensure the last day (Feb 28) has the exact forecasted value
        if (future.length > 0) {
          future[future.length - 1].rate = todayRate;
        }

        setHistory([...past, ...future]);
      }
    } catch (err) {
      console.error("Erreur fetch forecast:", err);
    }
  };

  // Fetch data when currency changes if already converted
  useEffect(() => {
    if (hasConverted) {
      fetchData();
    }
  }, [from]);

  const handleContinue = () => {
    setHasConverted(true);
    setCurrentPage(0);
    fetchData();
  };

  const rate = typeof todayParallel === "number" ? todayParallel : 1;
  const converted = to === "DZD" ? amount * rate : amount / rate;

  const inverse = () => {
    setFrom(to);
    setTo(from);
  };

  const minPoint = useMemo(
    () =>
      history.reduce(
        (a, b) => {
          if (!b.rate) return a;
          return a.rate < b.rate ? a : b;
        },
        { rate: Infinity, day: "" }
      ),
    [history]
  );

  const maxPoint = useMemo(
    () =>
      history.reduce(
        (a, b) => {
          if (!b.rate) return a;
          return a.rate > b.rate ? a : b;
        },
        { rate: -Infinity, day: "" }
      ),
    [history]
  );

  /* =============================
   * PAGINATION
   * ============================= */
  const forecastData = history.filter((d) => d.type === "forecast" && d.rate !== null);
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

  // Filter history for chart to remove null rates
  const chartHistory = history.filter((item) => item.rate !== null);

  // Calculate Y-axis domain
  const calculateYAxisDomain = () => {
     return [240, 300];
  };

  const yAxisDomain = calculateYAxisDomain();

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        {/* CONVERTER */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Currency Converter
          </h2>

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

            <button onClick={inverse} className="px-4 font-bold text-xl">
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
            className="w-full border rounded-lg px-4 py-3 mt-1 bg-gray-50 font-semibold"
          />

          <button
            onClick={handleContinue}
            className="w-full mt-6 bg-[#0B5D1E] text-white py-3 rounded-xl"
          >
            Continue
          </button>
        </div>

        {/* CHART + TABLE */}
        {hasConverted && (
          <div className="mt-12 border-t pt-8">
            <div className="flex justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">
                  {from} → {to}
                </p>
                <p className="text-4xl font-bold">
                  {typeof todayParallel === "number"
                    ? todayParallel.toFixed(2)
                    : "--"}
                </p>
              </div>

              <div className="flex gap-6 text-sm">
                <div>
                  <p className="text-gray-500">Min</p>
                  <p className="font-semibold">
                    {minPoint.rate !== Infinity && minPoint.rate !== -Infinity
                      ? minPoint.rate.toFixed(2)
                      : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Max</p>
                  <p className="font-semibold">
                    {maxPoint.rate !== -Infinity && maxPoint.rate !== Infinity
                      ? maxPoint.rate.toFixed(2)
                      : "-"}
                  </p>
                </div>
              </div>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <Line
                    dataKey="rate"
                    stroke="#B91C1C"
                    strokeWidth={3}
                    dot={false}
                    data={chartHistory.filter((h) => h.type === "history")}
                  />
                  <Line
                    dataKey="rate"
                    stroke="#0B5D1E"
                    strokeWidth={3}
                    dot={false}
                    strokeDasharray="5 5"
                    data={chartHistory.filter((h) => h.type === "forecast")}
                  />
                  <XAxis dataKey="day" />
                  <YAxis 
                    domain={yAxisDomain}
                    tickFormatter={(value) => value.toFixed(0)}
                  />
                  <Tooltip 
                    formatter={(value) => [
                      typeof value === "number" ? value.toFixed(4) : value,
                      "Rate"
                    ]}
                    labelFormatter={(label) => `Date: ${label}`}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* FORECAST TABLE */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">
                Next 30 days forecast
              </h3>

              {/* Table Header with green background */}
              <div className="flex justify-between py-3 mb-2 bg-[#0B5D1E] text-white rounded-t-lg px-4 font-semibold">
                <span>Date</span>
                <span>Rate</span>
                <span>Change</span>
              </div>

              {/* Table Rows */}
              {paginatedData.map((d, i) => {
                const globalIndex = currentPage * itemsPerPage + i;
                const prev = forecastData[globalIndex - 1];
                const diff = prev && d.rate && prev.rate ? d.rate - prev.rate : 0;
                const isPositive = diff > 0;

                return (
                  <div
                    key={i}
                    className="flex justify-between py-2 border-b px-4 hover:bg-gray-50 transition-colors duration-150"
                  >
                    <span>{d.day}</span>
                    <span>{d.rate ? d.rate.toFixed(4) : "--"}</span>
                    <span
                      className={
                        diff === 0 ? "text-gray-600" : isPositive ? "text-green-600 font-semibold" : "text-red-600 font-semibold"
                      }
                    >
                      {diff !== 0 && (isPositive ? "+" : "")}
                      {diff.toFixed(4)}
                    </span>
                  </div>
                );
              })}

              {/* Pagination */}
              <div className="flex justify-between mt-4 items-center">
                <button 
                  onClick={prevPage} 
                  disabled={currentPage === 0}
                  className={`p-2 rounded-full transition-all duration-200 ${
                    currentPage === 0 
                      ? 'text-gray-400 cursor-not-allowed' 
                      : 'text-black hover:bg-[#0B5D1E] hover:text-white hover:scale-110'
                  }`}
                >
                  <ChevronLeft />
                </button>
                <div className="text-sm text-gray-600">
                  Page {currentPage + 1} of {totalPages || 1}
                </div>
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages - 1}
                  className={`p-2 rounded-full transition-all duration-200 ${
                    currentPage === totalPages - 1 
                      ? 'text-gray-400 cursor-not-allowed' 
                      : 'text-black hover:bg-[#0B5D1E] hover:text-white hover:scale-110'
                  }`}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}