export interface InvoiceData {
  invoiceType: "tracked" | "freeform"
  client: { id: string; name: string; contact: string; email: string } | null
  projects: any[]
  hoursSettings: {
    includeHours: "all" | "none"
    displayFormat: "task" | "person" | "project" | "detailed"
  }
  expensesSettings: {
    includeExpenses: "all" | "none"
    displayFormat: "category" | "person" | "project" | "detailed"
  }
  invoiceDetails: {
    invoiceId: string
    poNumber: string
    issueDate: string
    dueDate: string
    paymentTerms: string
    subject: string
  }
  lineItems: Array<{
    id: string
    type: string
    description: string
    quantity: number
    unitPrice: number
    amount: number
    project: string
  }>
  invoiceNotes: {
    termsConditions: string
    thankYouMessage: string
    remittanceInfo: string
    showTerms: boolean
    showThankYou: boolean
    showRemittance: boolean
  }
  sendInfo: {
    sendAs: string
    recipients: string
    subject: string
    message: string
    includePdf: boolean
  }
}

export type TInvoiceType = {
  id: number;
  title: string;
  description: string;
}
