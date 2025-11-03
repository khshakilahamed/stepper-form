"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InvoiceData } from "@/types/invoice";
import { Calendar, ChevronDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

interface DetailsStepProps {
  data: InvoiceData;
  onUpdate: (updates: Partial<InvoiceData>) => void;
}

const LINE_ITEMS = [
  {
    id: "1",
    type: "Service",
    description: "Website Redesign - Development Services",
    quantity: 45.5,
    unitPrice: 75,
    amount: 3412.5,
    project: "Website Redesign",
  },
  {
    id: "2",
    type: "Product",
    description: "Website Redesign - Project Expenses",
    quantity: 1,
    unitPrice: 250,
    amount: 250.0,
    project: "Website Redesign",
  },
];

export function DetailsStep({ data, onUpdate }: DetailsStepProps) {
  const [lineItems, setLineItems] = useState(LINE_ITEMS);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    invoiceNote: true,
    paymentInstructions: true,
    termsConditions: true,
    thankYouMessage: true,
    remittanceInfo: true,
  });

  const [invoiceData, setInvoiceData] = useState({
    invoiceNotesData: {
      termsConditions: "",
      paymentInstructions:
        "Please remit payment within the specified terms. Wire transfer details available upon request.",
      showtermsConditions: false,
      thankYouMessage:
        "Thank you for your business! We appreciate the opportunity to work with you.",
      showthankyouMessage: false,
      remittanceInfo: "",
      showremittanceInfo: false,
    },
  });

  const handleDetailChange = (field: string, value: string) => {
    onUpdate({
      invoiceDetails: {
        ...data.invoiceDetails,
        [field]: value,
      },
    });
  };

  const handleAddLineItem = () => {
    const newItem = {
      id: Date.now().toString(),
      type: "Service",
      description: "",
      quantity: 1,
      unitPrice: 0,
      amount: 0,
      project: "",
    };
    setLineItems([...lineItems, newItem]);
  };

  const handleLineItemChange = (id: string, field: string, value: any) => {
    setLineItems(
      lineItems.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          if (field === "quantity" || field === "unitPrice") {
            updated.amount = (updated.quantity || 0) * (updated.unitPrice || 0);
          }
          return updated;
        }
        return item;
      })
    );
    onUpdate({ lineItems });
  };

  const handleRemoveLineItem = (id: string) => {
    const updated = lineItems.filter((item) => item.id !== id);
    setLineItems(updated);
    onUpdate({ lineItems: updated });
  };

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const tax = 0;
  const total = subtotal + tax;

  const handleNotesChange = (field: string, value: any) => {
    const data = invoiceData?.invoiceNotesData[
      field as keyof typeof invoiceData.invoiceNotesData
    ] as string;

    if (data?.length >= 500) {
      return;
    }

    setInvoiceData((prev) => ({
      ...prev,
      invoiceNotesData: {
        ...prev.invoiceNotesData,
        [field]: value,
      },
    }));
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="space-y-8">

      {/* Calculation breakdown */}
      <div className="p-4 rounded-lg border border-primary/20 bg-primary/10">
        <h2 className="text-primary/75">Calculation Breakdown</h2>
        <div className="flex justify-between w-full">
          <p>Subtotal:</p>
          <p>$3662.50</p>
        </div>
        <p className="h-px bg-primary/15 text-primary my-2"/>
        <div className="flex justify-between w-full">
          <p>Total:</p>
          <p>$3662.50</p>
        </div>
      </div>

      {/* Invoice Details Section */}
      <Card className="p-6">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            New invoice for TechCorp Solutions
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="border rounded-lg p-6">
            <h3 className="text-base font-semibold mb-4">Invoice Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Invoice ID */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="invoice-id"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Invoice ID <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="invoice-id"
                    className="md:w-[60%]"
                    value="INV-202511-678"
                    readOnly
                  />
                </div>

                {/* PO Number */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="po-number"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    PO Number
                  </Label>
                  <Input
                    id="po-number"
                    className="md:w-[60%]"
                    placeholder="Enter PO number"
                  />
                </div>

                {/* Issue Date */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="issue-date"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Issue Date
                  </Label>
                  <Input
                    id="issue-date"
                    className="md:w-[60%]"
                    type="date"
                    value="2025-11-02"
                  />
                </div>

                {/* Payment Terms */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="payment-terms"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Payment Terms
                  </Label>
                  <Select defaultValue="net30">
                    <SelectTrigger
                      id="payment-terms"
                      className="w-full md:w-[60%]"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net15">Net 15</SelectItem>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="subject"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Subject <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="subject"
                    className="md:w-[60%]"
                    value="Invoice for TechCorp Solutions"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Invoice For */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label className="md:w-[40%] font-medium md:text-right block">
                    Invoice For
                  </Label>
                  <div className="md:w-[60%] flex md:items-center gap-2">
                    <Input value="TechCorp Solutions" readOnly />
                    <Button variant="link" className="text-blue-600 px-0">
                      Change
                    </Button>
                  </div>
                </div>

                {/* Tax */}
                <div className="space-x-2">
                  <div className="flex flex-col md:flex-row md:items-center space-x-2">
                    <Label
                      htmlFor="tax"
                      className="md:w-[40%] md:text-right font-medium block"
                    >
                      Tax
                    </Label>
                    <div className="md:w-[60%]">
                      <div className="flex items-center space-x-2">
                        <Input
                          id="tax"
                          type="number"
                          placeholder="0"
                          className="w-full"
                        />
                        <Select defaultValue="amount">
                          <SelectTrigger id="currency">
                            <SelectValue placeholder="" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="percent">%</SelectItem>
                            <SelectItem value="amount">$</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Applies to subtotal
                      </p>
                    </div>
                  </div>
                </div>

                {/* Discount */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="discount"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Discount
                  </Label>
                  <div className="space-x-2 md:w-[60%]">
                    <div className="flex items-center w-full space-x-2">
                      <Input
                        id="discount"
                        type="number"
                        placeholder="0"
                        className="w-full"
                      />
                      <Select defaultValue="percent">
                        <SelectTrigger id="currency">
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percent">%</SelectItem>
                          <SelectItem value="amount">$</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Applies to subtotal (max 100%)
                    </p>
                  </div>
                </div>

                {/* Currency */}
                <div className="flex flex-col md:flex-row md:items-center space-x-2">
                  <Label
                    htmlFor="currency"
                    className="md:w-[40%] md:text-right font-medium block"
                  >
                    Currency
                  </Label>
                  <Select defaultValue="usd">
                    <SelectTrigger id="currency" className="md:w-[60%]">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">🇺🇸 USD - US Dollar</SelectItem>
                      <SelectItem value="eur">🇪🇺 EUR - Euro</SelectItem>
                      <SelectItem value="gbp">
                        🇬🇧 GBP - Pound Sterling
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Line Items Section */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-foreground">Line Items</h2>
        <div className="rounded-lg border overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow>
                <TableHead className="text-center"></TableHead>
                <TableHead>ITEM TYPE</TableHead>
                <TableHead>DESCRIPTION</TableHead>
                <TableHead className="text-right">QUANTITY</TableHead>
                <TableHead className="text-right">UNIT PRICE</TableHead>
                <TableHead className="text-right">AMOUNT</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lineItems.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/50">
                  <TableCell className="text-center">
                    <Button
                      variant={"ghost"}
                      onClick={() => handleRemoveLineItem(item.id)}
                    >
                      ✕
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={item.type}
                      onValueChange={(v) =>
                        handleLineItemChange(item.id, "type", v)
                      }
                    >
                      <SelectTrigger className="w-24 h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Service">Service</SelectItem>
                        <SelectItem value="Product">Product</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div>
                      <Input
                        value={item.description}
                        onChange={(e) =>
                          handleLineItemChange(
                            item.id,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Description"
                        className="mb-1 h-9"
                      />
                      {item.project && (
                        <div className="text-xs text-muted-foreground">
                          Linked project:{" "}
                          <span className="text-primary font-medium">
                            {item.project}
                          </span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleLineItemChange(
                          item.id,
                          "quantity",
                          Number.parseFloat(e.target.value) || 0
                        )
                      }
                      className="text-right h-9"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) =>
                        handleLineItemChange(
                          item.id,
                          "unitPrice",
                          Number.parseFloat(e.target.value) || 0
                        )
                      }
                      className="text-right h-9"
                    />
                  </TableCell>
                  <TableCell className="text-right font-semibold text-foreground">
                    ${item.amount.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Button
          variant="ghost"
          onClick={handleAddLineItem}
          className="mt-4 text-primary"
        >
          + Add Line Item
        </Button>
      </div>

      {/* sub total */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-6 border col-span-2 gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Subtotal</span>
            <span className="font-bold text-lg text-foreground">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <hr />
          <div className="flex items-center justify-between space-y-2">
            <span className="text-sm font-medium text-muted-foreground">
              Adjustments
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-green-500 bg-green-100 hover:bg-green-200"
              >
                + Add addition
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-500 bg-red-100 hover:bg-red-200"
              >
                + Add deduction
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6 border bg-muted/30 gap-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-foreground">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Discount (0%)</span>
            <span className="text-destructive font-semibold">-$0.00</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Tax</span>
            <span className="font-semibold text-foreground">$0.00</span>
          </div>
          <hr />
          <div className="flex items-center justify-between">
            <span className="font-bold text-foreground">Amount due</span>
            <span className="text-2xl font-bold text-foreground">
              ${total.toFixed(2)}
            </span>
          </div>
        </Card>
      </div>

      {/* Notes Sections */}
      <div className="space-y-4">
        {[
          {
            field: "invoiceNote",
            title: "Invoice Notes",
            placeholder: "Enter invoice notes...",
          },
          {
            field: "paymentInstructions",
            title: "Payment Instructions",
            placeholder: "Enter payment instructions...",
          },
          {
            field: "termsConditions",
            title: "Terms & Conditions",
            placeholder: "Enter terms & conditions...",
          },
          {
            field: "thankYouMessage",
            title: "Thank You Message",
            placeholder: "Thank you message...",
          },
          {
            field: "remittanceInfo",
            title: "Remittance Information",
            placeholder: "Enter remittance information...",
          },
        ].map(({ field, title, placeholder }) => (
          <div key={field} className="border rounded-lg overflow-hidden">
            {/* Header with collapse button */}
            <div className="flex items-center justify-between bg-muted/30 px-6 py-4">
              <div className="flex items-center gap-3 flex-1">
                <button
                  onClick={() => toggleSection(field)}
                  className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  // aria-expanded={expandedSections[field]}
                >
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${
                      expandedSections[field] ? "" : "-rotate-90"
                    }`}
                  />
                </button>
                <h3 className="font-bold text-foreground">{title}</h3>
              </div>
              <div className="flex space-x-4">
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={
                      invoiceData.invoiceNotesData[
                        `show${title.replace(
                          /\s/g,
                          ""
                        )}` as keyof typeof invoiceData.invoiceNotesData
                      ] as boolean
                    }
                    onCheckedChange={(v) =>
                      handleNotesChange(
                        `show${title.replace(/\s/g, "")}`,
                        v as boolean
                      )
                    }
                  />
                  <span className="text-sm text-muted-foreground">
                    Show on PDF/email
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={
                      invoiceData.invoiceNotesData[
                        `enabled${title.replace(
                          /\s/g,
                          ""
                        )}` as keyof typeof invoiceData.invoiceNotesData
                      ] as boolean
                    }
                    onCheckedChange={(v) =>
                      handleNotesChange(
                        `enabled${title.replace(/\s/g, "")}`,
                        v as boolean
                      )
                    }
                  />
                  <span className="text-sm text-muted-foreground">Enabled</span>
                </div>
              </div>
            </div>

            {/* Collapsible content */}
            {expandedSections[field] && (
              <div className="px-6 py-4 border-t space-y-3">
                <Textarea
                  placeholder={placeholder}
                  value={
                    invoiceData.invoiceNotesData[
                      field as keyof typeof invoiceData.invoiceNotesData
                    ] as string
                  }
                  onChange={(e) => handleNotesChange(field, e.target.value)}
                  rows={3}
                  className="text-sm resize-none"
                />
                <div className="text-xs text-muted-foreground">
                  {(
                    invoiceData.invoiceNotesData[
                      field as keyof typeof invoiceData.invoiceNotesData
                    ] as string
                  )?.length || 0}
                  /500 characters • Markdown supported
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
