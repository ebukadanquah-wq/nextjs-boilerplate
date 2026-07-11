"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GOLD = "#d4af37";
const COLORS = ["#d4af37", "#b8912b", "#e6c65b", "#8a6d1f", "#f0d570", "#a37f14"];

export function ApplicationsByStageChart({
  data,
}: {
  data: { stage: string; count: number }[];
}) {
  return (
    <ChartCard title="Applications by stage">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
        <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
        <Tooltip />
        <Bar dataKey="count" fill={GOLD} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartCard>
  );
}

export function CountriesChart({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  return (
    <ChartCard title="Applications by country">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={90}
          label={{ fontSize: 11 }}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ChartCard>
  );
}

export function MonthlyGrowthChart({
  data,
}: {
  data: { month: string; users: number }[];
}) {
  return (
    <ChartCard title="Monthly growth (new users)">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="users"
          stroke={GOLD}
          strokeWidth={2}
          dot={{ r: 3 }}
        />
      </LineChart>
    </ChartCard>
  );
}

export function RevenueChart({
  data,
}: {
  data: { month: string; revenue: number }[];
}) {
  return (
    <ChartCard title="Revenue (paid)">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip />
        <Bar dataKey="revenue" fill={GOLD} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartCard>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactElement;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
