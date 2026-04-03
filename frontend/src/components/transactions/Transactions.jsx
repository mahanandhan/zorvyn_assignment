import React, { useState } from "react";
import { ArrowUpRight, ArrowDownLeft, Plus, Search } from "lucide-react";

const INITIAL_DATA = [
  { id: 1, description: "Cloud Infra", category: "DevOps", amount: 450, type: "expense", status: "Completed" },
  { id: 2, description: "Revenue", category: "Income", amount: 3200, type: "income", status: "Completed" },
];

const Transactions = () => {
  const [role, setRole] = useState("Admin");
  const [transactions, setTransactions] = useState(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "SaaS",
    type: "income",
  });

  // handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // add transaction
  const handleAdd = () => {
    if (!form.description || !form.amount) return;

    const newTransaction = {
      id: Date.now(),
      description: form.description,
      category: form.category,
      amount: Number(form.amount),
      type: form.type,
      status: "Completed",
    };

    setTransactions([newTransaction, ...transactions]);
    setIsModalOpen(false);

    setForm({
      description: "",
      amount: "",
      category: "SaaS",
      type: "income",
    });
  };

  // search filter
  const filteredTransactions = transactions.filter((t) =>
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Transactions</h1>

        {/* ROLE SWITCH */}
        <div className="flex bg-slate-900 rounded-xl p-1 border border-slate-800">
          <button
            onClick={() => setRole("Admin")}
            className={`px-4 py-2 text-xs font-bold rounded-lg ${
              role === "Admin" ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            ADMIN
          </button>
          <button
            onClick={() => setRole("Viewer")}
            className={`px-4 py-2 text-xs font-bold rounded-lg ${
              role === "Viewer" ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            VIEWER
          </button>
        </div>
      </div>

      {/* SEARCH + ADD */}
      <div className="flex justify-between items-center mb-6 gap-4">

        {/* SEARCH BAR */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-900 border border-slate-800 pl-10 pr-4 py-2 rounded-xl w-64 text-sm focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* ADD BUTTON */}
        {role === "Admin" && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl flex items-center gap-2 transition-all"
          >
            <Plus size={18} /> Add Transaction
          </button>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-[#0d1117] rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full">
          <thead className="text-slate-400 text-xs">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-center">Category</th>
              <th className="p-4 text-right">Amount</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="border-t border-slate-800 hover:bg-slate-900/50 transition">
                <td className="p-4 flex items-center gap-3">
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded ${
                      t.type === "income"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-slate-700 text-white"
                    }`}
                  >
                    {t.type === "income" ? (
                      <ArrowUpRight size={16} />
                    ) : (
                      <ArrowDownLeft size={16} />
                    )}
                  </div>
                  {t.description}
                </td>

                <td className="p-4 text-center text-slate-400">
                  {t.category}
                </td>

                <td className="p-4 text-right font-bold">
                  {t.type === "income" ? "+" : "-"}${t.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY STATE */}
        {filteredTransactions.length === 0 && (
          <p className="text-center text-slate-500 py-6">
            No transactions found
          </p>
        )}
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#0d1117] p-8 rounded-2xl w-96 border border-slate-800">

            <h2 className="text-xl font-bold mb-4">Add Transaction</h2>

            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="w-full mb-3 p-2 bg-slate-900 border border-slate-700 rounded"
            />

            <input
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              className="w-full mb-3 p-2 bg-slate-900 border border-slate-700 rounded"
            />

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full mb-3 p-2 bg-slate-900 border border-slate-700 rounded"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-2 text-slate-400"
              >
                Cancel
              </button>

              <button
                onClick={handleAdd}
                className="flex-1 py-2 bg-blue-600 rounded hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;