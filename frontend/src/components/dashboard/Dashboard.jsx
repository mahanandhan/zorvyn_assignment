import React from "react";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp
} from "lucide-react";
const transactions = [
  { amount: 450, type: "expense" },
  { amount: 3200, type: "income" },
  { amount: 850, type: "expense" },
  { amount: 620, type: "expense" },
  { amount: 1450, type: "income" },
  { amount: 120, type: "expense" }
];

const Dashboard = () => {
  let income = 0;
  let expenses = 0;

  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  });

  const balance = income - expenses + 15000;

  return (
    <div className="text-slate-300">
      
      {/* HEADER */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white tracking-tight">
          Intelligence Overview
        </h1>

        <div className="flex items-center gap-2 mt-2">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
          <p className="text-slate-500 text-sm uppercase tracking-widest">
            Live Portfolio Feed
          </p>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <StatCard
          title="Net Assets"
          value={`$${balance}`}
          icon={<Wallet />}
          trend="+12.5%"
          isPositive
        />

        <StatCard
          title="Inflow"
          value={`$${income}`}
          icon={<ArrowUpRight />}
          trend="+5.2%"
          isPositive
        />

        <StatCard
          title="Outflow"
          value={`$${expenses}`}
          icon={<ArrowDownLeft />}
          trend="-2.1%"
          isPositive={false}
        />

        <StatCard
          title="Performance"
          value="89.4%"
          icon={<TrendingUp />}
          trend="+4.1%"
          isPositive
        />

      </div>
    </div>
  );
};



// SAME HOVER CARD DESIGN
const StatCard = ({ title, value, icon, trend, isPositive }) => (
  <div className="bg-[#0d1117] border border-slate-800/60 p-8 rounded-[32px] group hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden">
    
    {/* TOP HOVER LINE */}
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

    {/* ICON + TREND */}
    <div className="flex justify-between items-start mb-6">
      <div className="p-3.5 rounded-2xl bg-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 text-slate-400 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]">
        {React.cloneElement(icon, { size: 22 })}
      </div>

      <div
        className={`text-[10px] font-black px-2 py-1 rounded-md ${
          isPositive
            ? "bg-blue-500/10 text-blue-400"
            : "bg-rose-500/10 text-rose-400"
        }`}
      >
        {trend}
      </div>
    </div>

    {/* TEXT */}
    <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">
      {title}
    </p>

    <p className="text-3xl font-black text-white mt-2 italic">
      {value}
    </p>
  </div>
);

export default Dashboard;