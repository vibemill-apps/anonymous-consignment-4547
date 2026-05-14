"use client";

import { useState, useMemo } from "react";
import { groups, expenses, lastUpdated } from "@/lib/data";
import { formatCurrency, timeAgo } from "@/lib/utils";
import StatCard from "@/lib/components/StatCard";
import ExpenseTable from "@/lib/components/ExpenseTable";

export default function DashboardPage() {
  const [filterGroup, setFilterGroup] = useState<string>("All");

  const filteredExpenses = useMemo(() => {
    if (filterGroup === "All") return expenses;
    return expenses.filter((e) => e.groupName === filterGroup);
  }, [filterGroup]);

  const totalExpenses = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);

  const totalUnsettled = useMemo(() => {
    // Sum unsettled from groups that have expenses in the filtered set
    const groupNames = new Set(filteredExpenses.map((e) => e.groupName));
    return groups
      .filter((g) => groupNames.has(g.name))
      .reduce((sum, g) => sum + g.unsettled, 0);
  }, [filteredExpenses]);

  const groupCount = useMemo(() => {
    if (filterGroup === "All") return groups.length;
    return 1;
  }, [filterGroup]);

  const uniqueUsers = useMemo(() => {
    const usersSet = new Set<string>();
    filteredExpenses.forEach((e) => {
      usersSet.add(e.paidBy);
      e.participants.forEach((p) => usersSet.add(p));
    });
    return usersSet.size;
  }, [filteredExpenses]);

  return (
    <main className="min-h-screen bg-slate-49 p-4 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">📊 SplitClean Dashboard</h1>
          <p className="text-sm text-slate-500">
            Last updated <span className="font-medium">{timeAgo(lastUpdated)}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs text-slate-500">Live</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon="💰"
          trend="up"
          trendLabel={filterGroup === "All" ? "+12% this week" : ""}
          color="emerald"
        />
        <StatCard
          label="Unsettled Amount"
          value={formatCurrency(totalUnsettled)}
          icon="🔄"
          trend="down"
          trendLabel={totalUnsettled > 0 ? "Needs attention" : "All settled"}
          color={totalUnsettled > 0 ? "amber" : "emerald"}
        />
        <StatCard
          label="Active Groups"
          value={String(groupCount)}
          icon="👥"
          color="blue"
        />
        <StatCard
          label="People Involved"
          value={String(uniqueUsers)}
          icon="🧑‍🤝‍🧑"
          color="slate"
        />
      </div>

      {/* Filter & Table */}
      <div className="mb-4 flex items-center gap-3">
        <label htmlFor="group-filter" className="text-sm font-medium text-slate-600">
          Filter by group:
        </label>
        <select
          id="group-filter"
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200"
        >
          <option value="All">All Groups</option>
          {groups.map((g) => (
            <option key={g.id} value={g.name}>
              {g.icon} {g.name}
            </option>
          ))}
        </select>
        <span className="text-xs text-slate-400">
          {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? "s" : ""}
        </span>
      </div>

      <ExpenseTable expenses={filteredExpenses} />
    </main>
  );
}
// tweak
