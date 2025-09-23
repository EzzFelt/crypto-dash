"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface MainChartProps {
  title: string;
  data: { date: string; value: number }[];
}

export const MainChart = ({ title, data }: MainChartProps) => {
  return (
    <div className="bg-[#141325] text-white rounded-2xl shadow-md p-4 w-full">
      {/* Header */}
      <h2 className="text-lg font-semibold mb-4">{title}</h2>

      {/* Gráfico */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d2b45" />
            <XAxis dataKey="date" stroke="#8884d8" />
            <YAxis stroke="#8884d8" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e1c2f",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#8884d8"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
