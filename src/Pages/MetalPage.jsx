import { useState, useEffect, useMemo } from "react";
import StarrySky from "../Components/sky.jsx";
import Navbar from '../Components/Navbar.jsx'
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

  /* =======================
     LOAD STORED DATA
  ======================= */
  useEffect(() => {
    const stored = localStorage.getItem("metal_cached_data");
    if (!stored) return;

    const parsed = JSON.parse(stored);

    setGoldCurrentPrice(parsed.gold?.current ?? null);
    setGoldForecast(parsed.gold?.forecast ?? null);

    setSilverCurrentPrice(parsed.silver?.current ?? null);
    setSilverForecast(parsed.silver?.forecast ?? null);
  }, []);

  const saveCache = (metal, current, forecast) => {
    const existing = JSON.parse(
      localStorage.getItem("metal_cached_data") || "{}"
    );

    const updated = {
      ...existing,
      [metal]: {
        current,
        forecast,
        stored_at: new Date().toISOString(),
      },
    };

    localStorage.setItem("metal_cached_data", JSON.stringify(updated));
  };

  const ranges = [
    { label: "1 year", value: "1y" },
    { label: "2 months", value: "2m" },
    { label: "1 month", value: "1m" },
    { label: "All", value: "all" },
  ];

  /* =======================
     FETCH METAL
  ======================= */
  const fetchMetal = async (metal) => {
  try {
    /* ===== HISTORY (always fetched) ===== */
    const historyRes = await fetch(
      `http://localhost:8000/${metal}-price-history?range=${range}`
    );
    const historyJson = await historyRes.json();

    if (historyJson.success) {
      if (metal === "gold") setGoldHistory(historyJson.data);
      else setSilverHistory(historyJson.data);
    }

    /* ===== CURRENT + FORECAST (cached) ===== */
    const storedData = JSON.parse(localStorage.getItem("metal_cached_data") || "{}");
    const cached = storedData[metal];

    if (cached?.current != null && cached?.forecast != null) {
      // Already cached — use it and skip fetch
      if (metal === "gold") {
        setGoldCurrentPrice(cached.current);
        setGoldForecast(cached.forecast);
      } else {
        setSilverCurrentPrice(cached.current);
        setSilverForecast(cached.forecast);
      }
      return; // ✅ skip API call
    }

    /* ===== FETCH FORECAST IF NOT CACHED ===== */
    const forecastRes = await fetch(
      `http://localhost:8000/predict_${metal}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model_type: "direction",
          horizon: "monthly",
        }),
      }
    );

    const forecastJson = await forecastRes.json();

    if (forecastJson.success) {
      const forecastData = {
        direction: forecastJson.prediction.direction,
        up_prob: forecastJson.prediction.up_probability,
        down_prob: forecastJson.prediction.down_probability,
      };

      const currentPrice = historyJson.statistics.current_price;

      if (metal === "gold") {
        setGoldCurrentPrice(currentPrice);
        setGoldForecast(forecastData);
      } else {
        setSilverCurrentPrice(currentPrice);
        setSilverForecast(forecastData);
      }

      // Save to localStorage
      saveCache(metal, currentPrice, forecastData);
    }
  } catch (err) {
    console.error(`Error fetching ${metal}:`, err);
  }
};


  /* =======================
     EFFECT
  ======================= */
  useEffect(() => {
    fetchMetal("gold");
    fetchMetal("silver");
  }, [range]);

  /* =======================
     MIN / MAX
  ======================= */
  const getMinMax = (data) => {
    if (!data?.length) return {};
    return {
      minPoint: data.reduce((a, b) => (a.price < b.price ? a : b)),
      maxPoint: data.reduce((a, b) => (a.price > b.price ? a : b)),
    };
  };

  const goldMinMax = useMemo(() => getMinMax(goldHistory), [goldHistory]);
  const silverMinMax = useMemo(() => getMinMax(silverHistory), [silverHistory]);

  /* =======================
     PRICE SECTION
  ======================= */
  const PriceSection = ({
    title,
    history,
    currentPrice,
    forecast,
    minMax,
    lineColor,
  }) => (
    <div className="space-y-6">
     
      <h2 className="text-2xl font-bold">{title}</h2>

      <div className="flex gap-4 flex-wrap justify-center">
        <div className="flex-1 max-w-xs bg-green-50 border rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500">Current Price</p>
          <p className="text-xl font-bold">
            {currentPrice ? `${currentPrice.toFixed(2)} $` : "..."}
          </p>
        </div>

        <div className="flex-1 max-w-xs bg-yellow-50 border rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500">
            Forecast Direction (Next Month)
          </p>

          <p
            className={`text-xl font-bold ${
              forecast?.direction === "UP"
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {forecast?.direction === "UP"
              ? "▲ Up"
              : forecast?.direction === "DOWN"
              ? "▼ Down"
              : "..."}
          </p>

          {forecast && (
            <p className="text-xs text-gray-600">
              ↑ {(forecast.up_prob * 100).toFixed(1)}% | ↓{" "}
              {(forecast.down_prob * 100).toFixed(1)}%
            </p>
          )}
        </div>
      </div>

      <div className="h-72 bg-gray-50 rounded-lg p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={["auto", "auto"]} />
            <Tooltip />
            <Line
              dataKey="price"
              stroke={lineColor}
              strokeWidth={2}
              dot={false}
            />
            {minMax.minPoint && (
              <ReferenceDot
                x={minMax.minPoint.date}
                y={minMax.minPoint.price}
                r={4}
                fill="#0B5D1E"
              />
            )}
            {minMax.maxPoint && (
              <ReferenceDot
                x={minMax.maxPoint.date}
                y={minMax.maxPoint.price}
                r={4}
                fill="#D4AF37"
              />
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
      <div className="flex justify-center min-h-screen px-6">
        <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl p-10 space-y-12">
          <div className="flex gap-4 justify-center flex-wrap">
            {ranges.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setRange(btn.value)}
                className={`px-4 py-2 rounded-full ${
                  range === btn.value
                    ? "bg-green-700 text-white"
                    : "bg-gray-200"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <PriceSection
            title="Gold Prices (USD)"
            history={goldHistory}
            currentPrice={goldCurrentPrice}
            forecast={goldForecast}
            minMax={goldMinMax}
            lineColor="#B91C1C"
          />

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
