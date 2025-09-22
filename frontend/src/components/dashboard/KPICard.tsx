import { Card } from "@/components/ui/card";
import { TrendingUp, Package, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  type: 'sales' | 'units' | 'region';
  trend?: number;
  className?: string;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'sales':
      return TrendingUp;
    case 'units':
      return Package;
    case 'region':
      return MapPin;
    default:
      return TrendingUp;
  }
};

const getGradient = (type: string) => {
  switch (type) {
    case 'sales':
      return 'bg-gradient-primary';
    case 'units':
      return 'bg-gradient-secondary';
    case 'region':
      return 'bg-gradient-success';
    default:
      return 'bg-gradient-primary';
  }
};

const formatValue = (value: string | number, type: string) => {
  if (type === 'sales' && typeof value === 'number') {
    return `$${value.toLocaleString()}`;
  }
  if (type === 'units' && typeof value === 'number') {
    return value.toLocaleString();
  }
  return value.toString();
};

export function KPICard({ title, value, type, trend, className }: KPICardProps) {
  const Icon = getIcon(type);
  const gradientClass = getGradient(type);

  return (
    <Card className={cn(
      "relative overflow-hidden border-0 bg-gradient-card shadow-card-glow",
      "hover:shadow-primary-glow hover:-translate-y-1 transition-all duration-300",
      "animate-fade-up",
      className
    )}>
      {/* Gradient overlay */}
      <div className={cn("absolute inset-0 opacity-5", gradientClass)} />
      
      <div className="relative p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
              {title}
            </p>
            <p className="text-3xl font-bold text-foreground">
              {formatValue(value, type)}
            </p>
            {trend && (
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-3 w-3 text-success" />
                <span className="text-xs text-success">+{trend}%</span>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            )}
          </div>
          
          <div className={cn(
            "p-3 rounded-xl shadow-lg",
            gradientClass
          )}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    </Card>
  );
}