import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Search
} from "lucide-react";
const DATA = [
  {
    id: 1,
    date: "2024-05-27",
    description: "Cloud Infrastructure",
    category: "DevOps",
    amount: 450,
    type: "expense",
    status: "Completed"
  },
  {
    id: 2,
    date: "2024-05-29",
    description: "Partnership Revenue",
    category: "Income",
    amount: 3200,
    type: "income",
    status: "Completed"
  },
  {
    id: 3,
    date: "2024-05-23",
    description: "Workstation Lease",
    category: "Hardware",
    amount: 850,
    type: "expense",
    status: "Pending"
  }
];

const Transactions = () => {
  const [search, setSearch] = useState("");

  const filtered = DATA.filter(
    (t) =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="text-slate-300">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white">Transactions</h1>
        <p className="text-slate-500 mt-2">
          Monitor all financial activity
        </p>
      </div>
      <div className="bg-[#0d1117] border border-slate-800/60 rounded-[32px] overflow-hidden">

        <div className="p-6 border-b border-slate-800 flex justify-between items-center">

          <h3 className="text-xl font-bold text-white">
            Recent Activity
          </h3>

          {/* SEARCH */}
          <div className="relative group">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500"
            />
            <input
              type="text"
              placeholder="Search..."
              className="bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead>
              <tr className="text-slate-500 text-xs uppercase border-b border-slate-800">
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800">
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-blue-600/5 transition group"
                >
                  {/* DESCRIPTION */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 flex items-center justify-center rounded-xl transition ${
                          t.type === "income"
                            ? "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white"
                            : "bg-slate-800 text-slate-500 group-hover:bg-white group-hover:text-black"
                        }`}
                      >
                        {t.type === "income" ? (
                          <ArrowUpRight size={18} />
                        ) : (
                          <ArrowDownLeft size={18} />
                        )}
                      </div>

                      <span className="font-bold text-white">
                        {t.description}
                      </span>
                    </div>
                  </td>

                  {/* CATEGORY */}
                  <td className="px-6 py-5 text-slate-400">
                    {t.category}
                  </td>

                  {/* DATE */}
                  <td className="px-6 py-5 text-slate-500 text-sm">
                    {t.date}
                  </td>

                  {/* AMOUNT */}
                  <td
                    className={`px-6 py-5 text-right font-bold ${
                      t.type === "income"
                        ? "text-blue-400"
                        : "text-white"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}${t.amount}
                  </td>

                  {/* STATUS */}
                  <td className="px-6 py-5 text-center">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        t.status === "Completed"
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default Transactions;