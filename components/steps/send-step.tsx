"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InvoiceData, IProject } from "@/types/invoice";
import Balance from "../helperComponents/Balance";
import { Badge } from "../ui/badge";
import { useEffect } from "react";
import { Checkbox } from "../ui/checkbox";

interface SendStepProps {
  data: InvoiceData;
  onUpdate: (updates: Partial<InvoiceData>) => void;
  setCurrentStep: (value: number) => void;
}

export function SendStep({ data, onUpdate, setCurrentStep }: SendStepProps) {
  const handleSendInfoChange = (field: string, value: string | boolean) => {
    onUpdate({
      sendInfo: {
        ...data.sendInfo,
        [field]: value,
      },
    });
  };

  useEffect(() => {
    if (!data?.sendInfo?.message) {
      const totalAmount = data?.projects.reduce(
        (sum: number, project: IProject) => {
          return sum + (project?.amount || 0);
        },
        0
      );

      const messageBody = `
      Dear ${data?.client ? data?.client?.name : ""},
      Please find attached invoice ${
        data?.invoiceDetails?.invoiceId
      } for ${totalAmount}.
      Due date: ${data?.invoiceDetails?.dueDate}
      Thank you for your business!
      `;

      onUpdate({
        sendInfo: {
          ...data?.sendInfo,
          message: messageBody,
        },
      });
    }
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <Balance />
        <Card className="flex flex-row justify-between items-center py-3 px-4 gap-4 mt-0 rounded-t-none border-t-0">
          <div className="space-x-1">
            <p className="inline-block">
              Invoice {data?.invoiceDetails?.invoiceId}
            </p>
            <Badge variant={"secondary"}>Draft</Badge>
          </div>
          <div>
            <Button variant={"outline"}>Preview</Button>
            <Button variant={"outline"}>PDF</Button>
            <Button variant={"outline"}>Print</Button>
          </div>
        </Card>
      </div>

      <Card className="p-4">
        <div>
          <h2 className="text-lg font-medium text-foreground">Send Invoice</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="send-as">Send as</Label>
            <Select
              value={data.sendInfo.sendAs}
              onValueChange={(v) => handleSendInfoChange("sendAs", v)}
            >
              <SelectTrigger id="send-as">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pitec Clinical <billing@pitecclinical.com>">
                  Pitec Clinical {"<billing@pitecclinical.com>"}
                </SelectItem>
                <SelectItem value="support@pitecclinical.com">
                  support@pitecclinical.com
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="recipients">Recipients *</Label>
          <Input
            id="recipients"
            value={data.sendInfo.recipients}
            onChange={(e) => handleSendInfoChange("recipients", e.target.value)}
            placeholder="billing@techcorp.com"
          />
          <p className="text-sm text-muted-foreground">
            Separate multiple emails with commas
          </p>
          <div className="flex gap-2 pt-2">
            <Button
              variant="ghost"
              className="text-primary p-0 h-auto font-medium"
            >
              + Add CC
            </Button>
            <Button
              variant="ghost"
              className="text-primary p-0 h-auto font-medium"
            >
              + Add BCC
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Message subject *</Label>
          <Input
            id="subject"
            value={data.sendInfo.subject}
            onChange={(e) => handleSendInfoChange("subject", e.target.value)}
            placeholder={`Invoice ${data?.invoiceDetails?.invoiceId} for ABC Company`}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message body *</Label>
          <Textarea
            id="message"
            // value={messageBody}
            value={data?.sendInfo?.message}
            onChange={(e) => handleSendInfoChange("message", e.target.value)}
            placeholder=""
            rows={10}
            className="resize-none"
          />
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <Checkbox id="pdfAttachment" />
        <Label htmlFor="pdfAttachment" className="text-muted-foreground">
          Include a PDF version of the invoice
        </Label>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button>Send invoice</Button>
        <Button variant={"outline"} onClick={() => setCurrentStep(2)}>View preview</Button>
        <Button variant="outline" onClick={() => setCurrentStep(0)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
