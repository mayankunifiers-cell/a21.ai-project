import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { RegionSales } from "@/types/dashboard";

interface RegionChartProps {
  data: RegionSales[];
}

export function RegionChart({ data }: RegionChartProps) {
  const formatTooltip = (value: number) => [`$${value.toLocaleString()}`, 'Sales'];

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-card-glow animate-fade-up">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Sales by Region</h3>
        <p className="text-sm text-muted-foreground">Regional performance comparison</p>
      </div>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="region" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip 
              formatter={formatTooltip}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 12px hsl(var(--background) / 0.15)'
              }}
            />
            <Bar 
              dataKey="sales" 
              fill="url(#regionGradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="regionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}