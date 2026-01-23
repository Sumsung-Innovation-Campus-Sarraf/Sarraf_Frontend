import { useState, useEffect, useMemo } from "react";
import StarrySky from "../Components/sky.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";

export default function MetalsPage() {
  const [range, setRange] = useState("1y");

  /* =======================
     GOLD STATE
  ======================= */
  const [goldHistory, setGoldHistory] = useState([]);
  const [goldCurrentPrice, setGoldCurrentPrice] = useState(null);
  const [goldForecast, setGoldForecast] = useState(null);

  /* =======================
     SILVER STATE
  ======================= */
  const [silverHistory, setSilverHistory] = useState([]);
  const [silverCurrentPrice, setSilverCurrentPrice] = useState(null);
  const [silverForecast, setSilverForecast] = useState(null);

  const ranges = [
    { label: "1 year", value: "1y" },
    { label: "2 months", value: "2m" },
    { label: "1 month", value: "1m" },
    { label: "All", value: "all" },
  ];

  /* =======================
     FETCH GOLD HISTORY
  ======================= */
  useEffect(() => {
    const fetchGoldHistory = async () => {
      try {
        const res = await fetch(
          `http://localhost:8000/gold-price-history?range=${range}`
        );
        const json = await res.json();
        if (json.success) {
          setGoldHistory(json.data);
          setGoldCurrentPrice(json.statistics.current_price);
        }
      } catch (err) {
        console.error("Error fetching gold history:", err);
      }
    };
    fetchGoldHistory();
  }, [range]);

  /* =======================
     FETCH GOLD FORECAST
  ======================= */
  useEffect(() => {
    const fetchGoldForecast = async () => {
      try {
        const res = await fetch("http://localhost:8000/predict_gold", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model_type: "direction", horizon: "monthly" }),
        });
        const json = await res.json();
        if (json.success) {
          setGoldForecast({
            direction: json.prediction.direction,
            up_prob: json.prediction.up_probability,
            down_prob: json.prediction.down_probability,
          });
        }
      } catch (err) {
        console.error("Error fetching gold forecast:", err);
      }
    };
    fetchGoldForecast();
  }, []);

  /* =======================
     FETCH SILVER HISTORY
  ======================= */
  useEffect(() => {
    const fetchSilverHistory = async () => {
      try {
        const res = await fetch(
          `http://localhost:8000/silver-price-history?range=${range}`
        );
        const json = await res.json();
        if (json.success) {
          setSilverHistory(json.data);
          setSilverCurrentPrice(json.statistics.current_price);
        }
      } catch (err) {
        console.error("Error fetching silver history:", err);
      }
    };
    fetchSilverHistory();
  }, [range]);

  /* =======================
     FETCH SILVER FORECAST
  ======================= */
  useEffect(() => {
    const fetchSilverForecast = async () => {
      try {
        const res = await fetch("http://localhost:8000/predict_silver", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ model_type: "direction", horizon: "monthly" }),
        });
        const json = await res.json();
        if (json.success) {
          setSilverForecast({
            direction: json.prediction.direction,
            up_prob: json.prediction.up_probability,
            down_prob: json.prediction.down_probability,
          });
        }
      } catch (err) {
        console.error("Error fetching silver forecast:", err);
      }
    };
    fetchSilverForecast();
  }, []);

  /* =======================
     MIN / MAX HELPERS
  ======================= */
  const getMinMax = (data) => {
    if (!data || data.length === 0) return {};
    const minPoint = data.reduce((a, b) => (a.price < b.price ? a : b));
    const maxPoint = data.reduce((a, b) => (a.price > b.price ? a : b));
    return { minPoint, maxPoint };
  };

  const goldMinMax = useMemo(() => getMinMax(goldHistory), [goldHistory]);
  const silverMinMax = useMemo(() => getMinMax(silverHistory), [silverHistory]);

  /* =======================
     PRICE SECTION COMPONENT
  ======================= */
  const PriceSection = ({ title, history, currentPrice, forecast, minMax, lineColor }) => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{title}</h2>

      {/* Info Boxes */}
      <div className="flex gap-4 flex-wrap justify-center">
        <div className="flex-1 max-w-xs bg-green-50 border border-green-300 rounded-xl p-4 text-center shadow">
          <p className="text-xs text-gray-500">Current Price</p>
          <p className="text-xl font-bold mt-1">
            {currentPrice ? currentPrice.toFixed(2) + " $" : "..."}
          </p>
        </div>

        <div className="flex-1 max-w-xs bg-yellow-50 border border-yellow-300 rounded-xl p-4 text-center shadow">
          <p className="text-xs text-gray-500">Forecast Direction (Next Month)</p>
          <p
            className={`text-xl font-bold mt-1 ${
              forecast?.direction === "UP" ? "text-green-600" : "text-red-500"
            }`}
          >
            {forecast?.direction === "UP"
              ? "▲ Up"
              : forecast?.direction === "DOWN"
              ? "▼ Down"
              : "..."}
          </p>

          {forecast && (
            <p className="text-xs text-gray-600 mt-1">
              ↑ {(forecast.up_prob * 100).toFixed(1)}% | ↓ {(forecast.down_prob * 100).toFixed(1)}%
            </p>
          )}

          <p className="text-xs text-gray-400 mt-1">Model accuracy: 68%</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72 bg-gray-50 p-2 rounded-lg">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke={lineColor} strokeWidth={2} dot={false} />
            {minMax.minPoint && (
              <ReferenceDot x={minMax.minPoint.date} y={minMax.minPoint.price} r={4} fill="#0B5D1E" />
            )}
            {minMax.maxPoint && (
              <ReferenceDot x={minMax.maxPoint.date} y={minMax.maxPoint.price} r={4} fill="#D4AF37" />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  /* =======================
     RENDER
  ======================= */
  return (
    <>
      <StarrySky />

      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="max-w-5xl w-full bg-white text-gray-900 rounded-2xl shadow-xl border p-10 space-y-12">
          {/* Range Buttons */}
          <div className="flex gap-4 flex-wrap justify-center">
            {ranges.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setRange(btn.value)}
                className={`px-4 py-2 rounded-full ${
                  range === btn.value ? "bg-green-700 text-white" : "bg-gray-200 text-gray-700"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* GOLD SECTION */}
          <PriceSection
            title="Gold Prices (USD)"
            history={goldHistory}
            currentPrice={goldCurrentPrice}
            forecast={goldForecast}
            minMax={goldMinMax}
            lineColor="#B91C1C"
          />

          {/* SILVER SECTION */}
          <PriceSection
            title="Silver Prices (USD)"
            history={silverHistory}
            currentPrice={silverCurrentPrice}
            forecast={silverForecast}
            minMax={silverMinMax}
            lineColor="#6B7280"
          />
        </div>
      </div>
    </>
  );
}
