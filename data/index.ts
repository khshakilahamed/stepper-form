import { TInvoiceType } from "@/types/invoice";

export const CLIENTS = [
  {
    id: "1",
    name: "TechCorp Solutions",
    contact: "John Smith",
    email: "billing@techcorp.com",
  },
  {
    id: "2",
    name: "Acme Corp",
    contact: "Jane Doe",
    email: "finance@acmecorp.com",
  },
  {
    id: "3",
    name: "Global Industries",
    contact: "Bob Wilson",
    email: "accounts@global.com",
  },
];

export const PROJECTS = [
  {
    id: "1",
    name: "Website Redesign",
    status: "Active",
    hours: 45.5,
    amount: 3412.5,
    expenses: 250.0,
  },
  {
    id: "2",
    name: "Mobile App Development",
    status: "Active",
    hours: 120,
    amount: 9600.0,
    expenses: 500.0,
  },
];

export const INVOICE_TYPES: TInvoiceType[] = [
  {
    id: 1,
    title: "Tracked time & expenses (T&M)",
    description: "Include billable hours and expenses from selected projects",
  },
  {
    id: 2,
    title: "Free-form",
    description: "Create invoice with custom line items",
  },
];

export const DISPLAY_EXPENSES = [
  {
    id: "1",
    title: "By category",
    description: "Group by expense type",
  },
  {
    id: "2",
    title: "By person",
    description: "Group by team member",
  },
  {
    id: "3",
    title: "By Project",
    description: "One line per project",
  },
  {
    id: "4",
    title: "Detailed (each entry)",
    description: "Every expense listed",
  },
];

export const DISPLAY_HOURS = [
  {
    id: "1",
    title: "By task",
    description: "Each task separate line",
  },
  {
    id: "2",
    title: "By person",
    description: "Group by team member",
  },
  {
    id: "3",
    title: "By Project",
    description: "One line per project",
  },
  {
    id: "4",
    title: "Detailed (each entry)",
    description: "Every time entry listed",
  },
];

export const INCLUDE_HOURS = [
  {
    value: "all",
    label: "All uninvoiced billable hours",
    desc: "Include all unbilled time entries",
  },
  {
    value: "none",
    label: "Do not include any hours",
    desc: "Skip time entries, expenses only",
  },
];

export const INCLUDE_EXPENSES = [
  {
    value: "all",
    label: "All uninvoiced billable expenses",
    desc: "Include all unbilled expense entries",
  },
  {
    value: "none",
    label: "Do not include any expenses",
    desc: "Skip expenses, time only",
  },
];