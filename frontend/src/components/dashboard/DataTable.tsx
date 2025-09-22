import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SalesData } from "@/types/dashboard";

interface DataTableProps {
  data: SalesData[];
}

const ITEMS_PER_PAGE = 10;

export function DataTable({ data }: DataTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const formatCurrency = (amount: number) => `$${amount.toLocaleString()}`;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  };

  return (
    <Card className="border-0 bg-gradient-card shadow-card-glow animate-fade-up">
      <div className="p-6 border-b border-border/50">
        <h3 className="text-lg font-semibold text-foreground">Sales Data</h3>
        <p className="text-sm text-muted-foreground">Detailed transaction records</p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-muted/30">
              <TableHead className="text-muted-foreground font-medium">Order ID</TableHead>
              <TableHead className="text-muted-foreground font-medium">Date</TableHead>
              <TableHead className="text-muted-foreground font-medium">Region</TableHead>
              <TableHead className="text-muted-foreground font-medium">Product</TableHead>
              <TableHead className="text-muted-foreground font-medium">Category</TableHead>
              <TableHead className="text-muted-foreground font-medium text-right">Sales Amount</TableHead>
              <TableHead className="text-muted-foreground font-medium text-right">Units Sold</TableHead>
              <TableHead className="text-muted-foreground font-medium">Sales Rep</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentData.map((row) => (
              <TableRow key={row.orderID} className="border-border/50 hover:bg-muted/30 transition-colors">
                <TableCell className="font-medium text-primary">{row.orderID}</TableCell>
                <TableCell className="text-foreground">{formatDate(row.date)}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {row.region}
                  </span>
                </TableCell>
                <TableCell className="text-foreground">{row.product}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    row.category === 'Electronics' 
                      ? 'bg-info/10 text-info' 
                      : 'bg-success/10 text-success'
                  }`}>
                    {row.category}
                  </span>
                </TableCell>
                <TableCell className="text-right font-semibold text-foreground">
                  {formatCurrency(row.salesAmount)}
                </TableCell>
                <TableCell className="text-right text-foreground">{row.unitsSold}</TableCell>
                <TableCell className="text-foreground">{row.salesRep}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between p-6 border-t border-border/50">
        <div className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to {Math.min(endIndex, data.length)} of {data.length} entries
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="border-border/50 hover:bg-muted/30"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => 
                page === 1 || 
                page === totalPages || 
                Math.abs(page - currentPage) <= 1
              )
              .map((page, index, filteredPages) => (
                <div key={page} className="flex items-center">
                  {index > 0 && filteredPages[index - 1] !== page - 1 && (
                    <span className="px-2 text-muted-foreground">...</span>
                  )}
                  <Button
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => goToPage(page)}
                    className={currentPage === page 
                      ? "bg-primary text-primary-foreground" 
                      : "border-border/50 hover:bg-muted/30"
                    }
                  >
                    {page}
                  </Button>
                </div>
              ))
            }
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="border-border/50 hover:bg-muted/30"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}