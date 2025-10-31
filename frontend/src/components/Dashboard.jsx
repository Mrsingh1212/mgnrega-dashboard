import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";
import { fetchPerformance } from "../api/api";
import { mockPerformance } from "../mock/mockdata.js";

export default function Dashboard({ district, onBack }) {
  const [data, setData] = useState(null);
  const [chartType, setChartType] = useState("bar"); // 'bar' | 'line'
  const { t } = useTranslation();

  // Fetch data when district changes
  useEffect(() => {
    if (!district) return;
    fetchPerformance(district)
      .then((res) => {
        if (res && res.current) setData(res);
        else setData(mockPerformance(district));
      })
      .catch(() => setData(mockPerformance(district)));
  }, [district]);

  if (!data)
    return <p className="text-center mt-10 text-gray-500">{t("loading")}</p>;

  const { current, trend } = data;

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 rounded-lg border border-gray-300 bg-white shadow-sm hover:bg-gray-100 transition"
      >
        ← Back
      </button>

      {/* Title */}
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        {district} - MGNREGA Performance Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-100 p-4 rounded-xl text-center shadow">
          <h3 className="text-lg font-semibold">👨‍👩‍👧‍👦 {t("households")}</h3>
          <p className="text-2xl font-bold text-green-700">
            {current.households}
          </p>
        </div>
        <div className="bg-blue-100 p-4 rounded-xl text-center shadow">
          <h3 className="text-lg font-semibold">📊 {t("persondays")}</h3>
          <p className="text-2xl font-bold text-blue-700">
            {current.persondays}
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-xl text-center shadow">
          <h3 className="text-lg font-semibold">💰 {t("wages")}</h3>
          <p className="text-2xl font-bold text-yellow-700">
            ₹{current.wages.toLocaleString()}
          </p>
        </div>
        <div className="bg-pink-100 p-4 rounded-xl text-center shadow">
          <h3 className="text-lg font-semibold">📅 {t("avgDays")}</h3>
          <p className="text-2xl font-bold text-pink-700">{current.avg_days}</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="w-full max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-gray-700 font-semibold text-lg">
            📈 {t("pastTrend") || "Past 6-Month Trend"}
          </h3>

          {/* Chart Type Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setChartType("bar")}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                chartType === "bar"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Bar
            </button>
            <button
              onClick={() => setChartType("line")}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${
                chartType === "line"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Line
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div
          className="relative w-full"
          style={{ minHeight: "300px", minWidth: "0" }}
        >
          <ResponsiveContainer width="100%" height={300}>
            {chartType === "bar" ? (
              <BarChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="persondays" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="persondays"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500 mt-6">
        {t("lastUpdated")}: {current.last_updated}
      </p>
    </div>
  );
}
