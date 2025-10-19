"use client";
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

export default function SpendByCategory() {
  const data = [
    { name: "Groceries", value: 420 },
    { name: "Restaurants", value: 380 },
    { name: "Subscriptions", value: 220 },
    { name: "Gas", value: 300 },
    { name: "Shopping", value: 480 },
  ];
  const COLORS = ["#0B5FFF", "#5CC4FF", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="card card-pad mt-4">
      <h2 className="font-semibold text-lg mb-3">Spend by Category</h2>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
            label
          >
            {data.map((entry, i) => (
              <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
