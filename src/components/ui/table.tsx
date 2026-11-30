import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import cn from "@/lib/cn";

const Table = ({ className, ...props }: HTMLAttributes<HTMLTableElement>) => (
  <div className="w-full overflow-auto">
    <table
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
);

const TableHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={cn("[&_tr]:border-b", className)} {...props} />
);

const TableBody = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />
);

const TableRow = ({
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement>) => (
  <tr
    className={cn(
      "border-b border-[#e0e0e0] transition-colors hover:bg-[#f8f9fa]",
      className,
    )}
    {...props}
  />
);

const TableHead = ({
  className,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement>) => (
  <th
    className={cn(
      "h-11 px-3 text-left align-middle text-xs font-semibold tracking-[0.05em] text-[#081854] uppercase",
      className,
    )}
    {...props}
  />
);

const TableCell = ({
  className,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement>) => (
  <td
    className={cn("px-3 py-3 align-middle text-[#1f2937]", className)}
    {...props}
  />
);

export { TableHeader, TableBody, TableRow, TableHead, TableCell };
export default Table;
