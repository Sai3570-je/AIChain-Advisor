import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import type { AllocationSegment } from "@/types";
import { Card } from "@/components/shared/Card";

interface AllocationChartProps {
  allocations: AllocationSegment[];
}

export const AllocationChart = ({ allocations }: AllocationChartProps) => {
  return (
    <Card padding="lg" className="h-full bg-[#050d18]/80">
      <h3 className="text-lg font-semibold text-white">Allocation Blend</h3>
      <p className="mt-2 text-sm text-cyan-100/70">
        Real-time weighting across strategy buckets.
      </p>
      <div className="mt-6 h-64 w-full">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={allocations}
              dataKey="percentage"
              nameKey="name"
              innerRadius={70}
              outerRadius={95}
              strokeWidth={2}
            >
              {allocations.map((entry) => (
                <Cell key={entry.name} fill={entry.color} stroke="#040a16" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "#0a1628",
                borderRadius: 16,
                border: "1px solid rgba(0,212,255,0.3)",
                color: "#fff"
              }}
              formatter={(value: number) => [`${value}%`, "Weight"]}
            />
            <Legend
              iconType="circle"
              formatter={(value) => <span className="text-xs text-cyan-100/80">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
