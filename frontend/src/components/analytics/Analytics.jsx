import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

// SAME DATA
const TREND_DATA = [
  { name: "May 01", balance: 14200 },
  { name: "May 05", balance: 13100 },
  { name: "May 10", balance: 15800 },
  { name: "May 15", balance: 14600 },
  { name: "May 20", balance: 18200 },
  { name: "May 25", balance: 17900 },
  { name: "May 30", balance: 21400 }
];

const CATEGORY_DATA = [
  { name: "DevOps", value: 450 },
  { name: "Marketing", value: 620 },
  { name: "Hardware", value: 850 },
  { name: "Utilities", value: 120 }
];

const COLORS = ["#3b82f6", "#60a5fa", "#1d4ed8", "#93c5fd"];

const Analytics = () => {
  return (
    <div className="text-slate-300">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white">Analytics</h1>
        <p className="text-slate-500 mt-2">Visual insights of your system</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#0d1117] border border-slate-800/60 rounded-[32px] p-8 relative overflow-hidden group">

          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white">Trend Analysis</h3>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA}>
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#1e293b" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" stroke="#475569" fontSize={10} />
                <YAxis hide />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "12px",
                    color: "#fff"
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#blueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="bg-[#0d1117] border border-slate-800/60 rounded-[32px] p-8">

          <h3 className="text-xl font-bold text-white mb-6">
            Asset Allocation
          </h3>

          <div className="h-60">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={CATEGORY_DATA}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {CATEGORY_DATA.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* LEGEND */}
          <div className="mt-6 space-y-3">
            {CATEGORY_DATA.map((item, idx) => (
              <div key={item.name} className="flex justify-between">
                <span className="text-slate-400">{item.name}</span>
                <span className="text-white font-bold">
                  ${item.value}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Analytics;