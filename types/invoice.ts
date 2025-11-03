export interface IClient {
  id: string;
  name: string;
  contact: string;
  email: string
};

export interface IProject {
  id: string;
  name: string;
  status: string;
  hours: number;
  amount: number;
}

export interface IHoursSettings {
  includeHours: string;
  displayFormat: string;
}

export interface IExpensesSettings {
  includeExpenses: string;
  displayFormat: string;
}

export interface IInvoiceDetails {
  invoiceId: string
  poNumber: string
  issueDate: string
  dueDate: string
  paymentTerms: string
  subject: string
}

export interface ILineItem {
  id: string
  type: string
  description: string
  quantity: number
  unitPrice: number
  amount: number
  project: string
}

export interface IInvoiceNotes {
  termsConditions: string
  thankYouMessage: string
  remittanceInfo: string
  showTerms: boolean
  showThankYou: boolean
  showRemittance: boolean
}

export interface ISendInfo {
  sendAs: string
  recipients: string
  subject: string
  message: string
  includePdf: boolean
}

export interface InvoiceData {
  invoiceType: string;
  client: IClient | null
  projects: IProject[]
  hoursSettings: IHoursSettings;
  expensesSettings: IExpensesSettings;
  invoiceDetails: IInvoiceDetails
  lineItems: ILineItem[]
  invoiceNotes: IInvoiceNotes;
  sendInfo: ISendInfo;
}

export type TInvoiceType = {
  id: number;
  title: string;
  description: string;
}
