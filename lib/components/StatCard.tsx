"use client";

import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
  color?: "emerald" | "amber" | "red" | "blue" | "slate";
}

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
  amber: "bg-amber-50 border-amber-200 text-amber-700",
  red: "bg-red-50 border-red-200 text-red-700",
  blue: "bg-blue-50 border-blue-200 text-blue-700",
  slate: "bg-slate-50 border-slate-200 text-slate-700",
};

const trendIcon: Record<string, string> = {
  up: "↑",
  down: "↓",
  neutral: "→",
};

const trendColor: Record<string, string> = {
  up: "text-emerald-600",
  down: "text-red-500",
  neutral: "text-slate-400",
};

export default function StatCard({ label, value, icon, trend, trendLabel, color = "slate" }: StatCardProps) {
  return (
    <div className={`rounded-xl border p-4 ${colorMap[color]} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium opacity-80">{label}</span>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <div className="mt-2 text-3xl font-bold tracking-tight">{value}</div>
      {trend && (
        <div className={`mt-1 flex items-center gap-1 text-sm ${trendColor[trend]}`}>
          <span>{trendIcon[trend]}</span>
          <span>{trendLabel || ""}</span>
        </div>
      )}
    </div>
  );
}
