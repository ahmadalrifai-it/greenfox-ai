"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { demandData, wasteData } from "@/lib/data";

const tooltipStyle = {
  borderRadius: 14,
  border: "1px solid hsl(var(--border))",
  background: "hsl(var(--card))",
  color: "hsl(var(--card-foreground))",
  fontSize: 12,
} as const;

export function DemandChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={demandData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="cCroissant" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.45} />
            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="cBroetchen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} width={36} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey="croissants" name="Croissants" stroke="#10b981" strokeWidth={2} fill="url(#cCroissant)" />
        <Area type="monotone" dataKey="broetchen" name="Brötchen" stroke="#0ea5e9" strokeWidth={2} fill="url(#cBroetchen)" />
        <Area type="monotone" dataKey="sauerteig" name="Sauerteig" stroke="#f59e0b" strokeWidth={2} fillOpacity={0} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function WasteChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={wasteData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} width={36} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--secondary))", opacity: 0.5 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="gerettet" name="Gerettet (kg)" fill="#10b981" radius={[6, 6, 0, 0]} stackId="a" />
        <Bar dataKey="ausschuss" name="Ausschuss (kg)" fill="#f43f5e" radius={[6, 6, 0, 0]} stackId="a" />
      </BarChart>
    </ResponsiveContainer>
  );
}
