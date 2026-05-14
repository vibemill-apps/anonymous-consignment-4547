"use client";

import { useState, useMemo } from "react";
import { Expense } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

interface ExpenseTableProps {
  expenses: Expense[];
}

type SortKey = "date" | "amount" | "description" | "groupName";

export default function ExpenseTable({ expenses }: ExpenseTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = useMemo(() => {
    const copy = [...expenses];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "amount") cmp = a.amount - b.amount;
      else if (sortKey === "date") cmp = a.date.localeCompare(b.date);
      else if (sortKey === "description") cmp = a.description.localeCompare(b.description);
      else if (sortKey === "groupName") cmp = a.groupName.localeCompare(b.groupName);
      return sortAsc ? cmp : -cmp;
    });
    return copy;
  }, [expenses, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return "";
    return sortAsc ? " ▲" : " ▼";
  };

  if (sorted.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400">
        No expenses match the current filter.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th
              className="px-4 py-3 text-left font-semibold text-slate-600 cursor-pointer hover:bg-slate-100"
              onClick={() => toggleSort("description")}
            >
              Description{sortIndicator("description")}
            </th>
            <th
              className="px-4 py-3 text-left font-semibold text-slate-600 cursor-pointer hover:bg-slate-100"
              onClick={() => toggleSort("amount")}
            >
              Amount{sortIndicator("amount")}
            </th>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Paid By</th>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Participants</th>
            <th
              className="px-4 py-3 text-left font-semibold text-slate-600 cursor-pointer hover:bg-slate-100"
              onClick={() => toggleSort("date")}
            >
              Date{sortIndicator("date")}
            </th>
            <th
              className="px-4 py-3 text-left font-semibold text-slate-600 cursor-pointer hover:bg-slate-100"
              onClick={() => toggleSort("groupName")}
            >
              Group{sortIndicator("groupName")}
            </th>
            <th className="px-4 py-3 text-left font-semibold text-slate-600">Category</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {sorted.map((expense) => (
            <tr key={expense.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3 font-medium text-slate-800">{expense.description}</td>
              <td className="px-4 py-3 text-slate-700">{formatCurrency(expense.amount)}</td>
              <td className="px-4 py-3 text-slate-600">{expense.paidBy}</td>
              <td className="px-4 py-3 text-slate-600">{expense.participants.join(", ")}</td>
              <td className="px-4 py-3 text-slate-500">{expense.date}</td>
              <td className="px-4 py-3">
                <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  {expense.groupName}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-500">{expense.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
