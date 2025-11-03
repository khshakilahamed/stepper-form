"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import type { InvoiceData } from "@/types/invoice"

interface SendStepProps {
  data: InvoiceData
  onUpdate: (updates: Partial<InvoiceData>) => void
}

export function SendStep({ data, onUpdate }: SendStepProps) {
  const handleSendInfoChange = (field: string, value: string | boolean) => {
    onUpdate({
      sendInfo: {
        ...data.sendInfo,
        [field]: value,
      },
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-6 text-lg font-bold text-foreground">Send Invoice</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="send-as" className="font-bold">
            Send as
          </Label>
          <Select value={data.sendInfo.sendAs} onValueChange={(v) => handleSendInfoChange("sendAs", v)}>
            <SelectTrigger id="send-as">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Pitec Clinical <billing@pitecclinical.com>">
                Pitec Clinical {"<billing@pitecclinical.com>"}
              </SelectItem>
              <SelectItem value="support@pitecclinical.com">support@pitecclinical.com</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label htmlFor="recipients" className="font-bold">
          Recipients *
        </Label>
        <Input
          id="recipients"
          value={data.sendInfo.recipients}
          onChange={(e) => handleSendInfoChange("recipients", e.target.value)}
          placeholder="billing@techcorp.com"
        />
        <p className="text-sm text-muted-foreground">Separate multiple emails with commas</p>
        <div className="flex gap-2 pt-2">
          <Button variant="ghost" className="text-primary p-0 h-auto font-medium">
            + Add CC
          </Button>
          <Button variant="ghost" className="text-primary p-0 h-auto font-medium">
            + Add BCC
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject" className="font-bold">
          Message subject *
        </Label>
        <Input
          id="subject"
          value={data.sendInfo.subject}
          onChange={(e) => handleSendInfoChange("subject", e.target.value)}
          placeholder="Invoice %invoice_id% from %company_name%"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="font-bold">
          Message body *
        </Label>
        <Textarea
          id="message"
          value={data.sendInfo.message}
          onChange={(e) => handleSendInfoChange("message", e.target.value)}
          placeholder="Dear %client_contact_name%,

Please find attached invoice %invoice_id% for %invoice_amount%.

Due date: %invoice_due_date%

Thank you for your business!"
          rows={10}
          className="resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button variant="outline" className="sm:flex-none bg-transparent">
          ◀ Preview
        </Button>
        <Button className="flex-1 sm:flex-none gap-2 bg-emerald-600 hover:bg-emerald-700">✓ Send invoice</Button>
        <Button variant="outline" className="sm:flex-none bg-transparent">
          Cancel
        </Button>
      </div>
    </div>
  )
}
