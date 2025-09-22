import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarIcon, Filter, RotateCcw } from "lucide-react";
import { FilterOptions } from "@/types/dashboard";

interface FilterControlsProps {
  onFiltersChange: (filters: FilterOptions) => void;
  onReset: () => void;
}

export function FilterControls({ onFiltersChange, onReset }: FilterControlsProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    region: 'all',
    dateRange: {
      start: '',
      end: ''
    }
  });

  const regions = ['all', 'North', 'South', 'East', 'West'];

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleDateRangeChange = (type: 'start' | 'end', value: string) => {
    const newDateRange = { ...filters.dateRange, [type]: value };
    const newFilters = { ...filters, dateRange: newDateRange };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      region: 'all',
      dateRange: { start: '', end: '' }
    };
    setFilters(resetFilters);
    onReset();
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-card-glow animate-fade-up">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Region Filter */}
        <div className="space-y-2">
          <Label htmlFor="region" className="text-sm font-medium text-foreground">
            Region
          </Label>
          <Select
            value={filters.region}
            onValueChange={(value) => handleFilterChange('region', value)}
          >
            <SelectTrigger className="bg-background/50 border-border/50">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border/50">
              {regions.map((region) => (
                <SelectItem key={region} value={region} className="hover:bg-muted/30">
                  {region === 'all' ? 'All Regions' : region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Start Date Filter */}
        <div className="space-y-2">
          <Label htmlFor="start-date" className="text-sm font-medium text-foreground">
            Start Date
          </Label>
          <div className="relative">
            <Input
              id="start-date"
              type="date"
              value={filters.dateRange.start}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
              className="bg-background/50 border-border/50 pr-10"
            />
            <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* End Date Filter */}
        <div className="space-y-2">
          <Label htmlFor="end-date" className="text-sm font-medium text-foreground">
            End Date
          </Label>
          <div className="relative">
            <Input
              id="end-date"
              type="date"
              value={filters.dateRange.end}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
              className="bg-background/50 border-border/50 pr-10"
            />
            <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Reset Button */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-transparent">Reset</Label>
          <Button
            onClick={handleReset}
            variant="outline"
            className="w-full border-border/50 hover:bg-muted/30"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset Filters
          </Button>
        </div>
      </div>
    </Card>
  );
}