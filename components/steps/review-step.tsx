"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { InvoiceData } from "@/types/invoice";
import {
  ArrowDown,
  ArrowDownNarrowWide,
  ChevronDown,
  File,
  FileChartLine,
  Paperclip,
} from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback } from "../ui/avatar";
import CalculationBreakdown from "../helperComponents/CalculationBreakdown";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Balance from "../helperComponents/Balance";

interface ReviewStepProps {
  data: InvoiceData;
}

export function ReviewStep({ data }: ReviewStepProps) {
  const subtotal = data.lineItems.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Calculation breakdown */}
      <CalculationBreakdown projects={data?.projects} />

      <div className="">
        <Balance />
        {/* Header Section */}
        <div className="shadow rounded-b-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 pb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                  PC
                </div>
                <h1 className="text-2xl font-bold text-foreground">PITEC IT</h1>
              </div>
            </div>
            <div className="text-right">
              <div>
                <h3 className="my-3 text-xl text-muted-foreground font-semibold border-2 p-2 inline-block rotate-12">
                  DRAFT
                </h3>
              </div>
              <div className="text-lg font-bold text-foreground">INVOICE</div>
              <div className="text-sm text-muted-foreground mt-4 space-y-1">
                <div>From</div>
                <div className="font-medium text-foreground">Pitec IT, Inc</div>
                <div>25 Second Street, 5th Floor</div>
                <div>Cambridge, MA 12345</div>
                <div>617-431-6655</div>
                <a
                  href="#"
                  className="text-primary hover:underline font-medium"
                >
                  pitecit.com
                </a>
              </div>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-sm text-muted-foreground">
                  Invoice for
                </span>
                <p className="font-bold text-lg text-foreground mt-1">
                  {data?.client?.name}
                </p>
                <p className="text-sm text-muted-foreground mt-2 space-y-1">
                  <div>25 Second Street, 5th Floor</div>
                  <div>Cambridge, MA 12345</div>
                </p>
                <Link
                  href="#"
                  className="text-primary text-sm hover:underline font-medium mt-2 inline-block underline"
                >
                  Edit info
                </Link>
              </div>
              <div className="">
                <div className="grid grid-cols-2 justify-between text-sm">
                  <h4 className="text-muted-foreground">Invoice ID</h4>
                  <p className="w-full text-right text-foreground">
                    {data?.invoiceDetails?.invoiceId}
                  </p>
                </div>
                <div className="grid grid-cols-2 justify-between text-sm">
                  <div className="text-sm text-muted-foreground">
                    Issue date
                  </div>
                  <p className="w-full text-right text-foreground">
                    {data?.invoiceDetails?.issueDate
                      ?.split("-")
                      .reverse()
                      .join("/")}
                  </p>
                </div>
                <div className="grid grid-cols-2 justify-between text-sm">
                  <div className="text-muted-foreground">Due date</div>
                  <p className="w-full text-right text-foreground">
                    {data?.invoiceDetails?.dueDate
                      ?.split("-")
                      .reverse()
                      .join("/")}{" "}
                    ({data?.invoiceDetails?.paymentTerms})
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-muted-foreground">Subject</p>
              <h3 className="text-foreground mb-4">
                {data?.invoiceDetails?.subject}
              </h3>
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted border-b">
                    <TableHead className="px-4 py-3 text-left text-sm font-semibold text-muted-foreground">
                      Description
                    </TableHead>
                    <TableHead className="px-4 py-3 text-right text-sm font-semibold text-muted-foreground">
                      Quantity
                    </TableHead>
                    <TableHead className="px-4 py-3 text-right text-sm font-semibold text-muted-foreground">
                      Unit price
                    </TableHead>
                    <TableHead className="px-4 py-3 text-right text-sm font-semibold text-muted-foreground">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {data.lineItems.map((item) => (
                    <TableRow
                      key={item.id}
                      className="border-b hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="px-4 py-3 text-sm text-foreground">
                        {item.description}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-right text-sm text-foreground">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-right text-sm text-foreground">
                        ${item.unitPrice.toFixed(2)}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-right text-sm font-semibold text-foreground">
                        ${item.amount.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Summary */}
            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center justify-between py-2 border-t">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold text-foreground">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between font-bold text-lg border-t pt-3">
                  <span className="text-foreground">Amount due</span>
                  <span className="text-foreground">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Attachment Buttons */}
          <div className="bg-gray-100 rounded-lg my-10 p-5 space-x-2">
            <Button variant={"outline"}>
              {" "}
              <Paperclip /> Attach file
            </Button>
            <Button variant={"outline"}>
              {" "}
              <FileChartLine /> Attach expense report
            </Button>
          </div>
        </div>
      </div>

      {/* Invoice history */}
      <Card className="p-6 gap-2 rounded-lg">
        <h2 className="text-xl font-semibold">Invoice history</h2>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-gray-700 text-white">
              CN
            </AvatarFallback>
          </Avatar>
          <div>
            <p>Invoice created.</p>
            <p className="text-muted-foreground">
              Pitec Clinical on 09/11/2025 at 10:50am
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
