"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { InvoiceData, TInvoiceType } from "@/types/invoice";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  BadgeQuestionMark,
  CircleQuestionMarkIcon,
  FileQuestionMark,
} from "lucide-react";
import { CLIENTS, DISPLAY_EXPENSES, DISPLAY_HOURS, INCLUDE_EXPENSES, INCLUDE_HOURS, INVOICE_TYPES, PROJECTS } from "@/data";

interface SetupStepProps {
  data: InvoiceData;
  onUpdate: (updates: Partial<InvoiceData>) => void;
}

export function SetupStep({ data, onUpdate }: SetupStepProps) {
  const [selectedClient, setSelectedClient] = useState<Record<
    any,
    string
  > | null>(null);
  const [selectedProjects, setSelectedProjects] = useState(["1"]);
  const [selectInvoiceType, setSelectInvoiceType] = useState<string | null>("");
  const [isSelectedAllProject, setIsSelectedAllProject] =
    useState<boolean>(false);

  const handleClientSelect = (clientId: string) => {
    const client = CLIENTS.find((c) => c.id === clientId);
    if (!client) {
      return setSelectedClient(null);
    }
    setSelectedClient(client);
    /* setSearchClient(client.name);
    setOpenDropdown(false);
    onUpdate({ client }); */
  };

  const handleProjectToggle = (projectId: string) => {
    const newProjects = selectedProjects.includes(projectId)
      ? selectedProjects.filter((id) => id !== projectId)
      : [...selectedProjects, projectId];
    setSelectedProjects(newProjects);
    onUpdate({
      projects: PROJECTS.filter((p) => newProjects.includes(p.id)),
    });
  };

  const handleSelectAllProject = (selectAll: boolean) => {
    if (selectAll) {
      setSelectedProjects(PROJECTS?.map((p) => p.id));
    } else {
      setSelectedProjects([]);
    }
  };

  const totalHours = selectedProjects.reduce((sum, id) => {
    const project = PROJECTS.find((p) => p.id === id);
    return sum + (project?.hours || 0);
  }, 0);

  const totalAmount = selectedProjects.reduce((sum, id) => {
    const project = PROJECTS.find((p) => p.id === id);
    return sum + (project?.amount || 0);
  }, 0);

  const totalExpenses = selectedProjects.reduce((sum, id) => {
    const project = PROJECTS.find((p) => p.id === id);
    return sum + (project?.expenses || 0);
  }, 0);

  return (
    <div className="space-y-8">
      {/* Invoice Type Section */}
      <Card className="p-4">
        <div>
          <h2 className="mb-4 text-lg font-bold text-foreground">
            Invoice Type
          </h2>
          <div className="space-y-3">
            <RadioGroup
              onValueChange={(value) => setSelectInvoiceType(value)}
              className="grid lg:grid-cols-2"
            >
              {INVOICE_TYPES?.map((invT: TInvoiceType) => (
                <label
                  key={invT?.id}
                  className={`flex items-start gap-4 p-4 rounded-lg  cursor-pointer transition-all hover:bg-primary/10 ${
                    selectInvoiceType === invT?.title
                      ? "bg-primary/5 border-2 border-primary"
                      : "bg-muted border-2 border-muted-foreground/20"
                  }`}
                >
                  <RadioGroupItem
                    value={invT?.title}
                    id={invT?.title}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor={invT?.title}
                      className="text-base font-semibold cursor-pointer"
                    >
                      {invT?.title}
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {invT?.description}
                    </p>
                  </div>
                </label>
              ))}
            </RadioGroup>

            <div className="flex items-center gap-4 p-4 rounded-lg border-1 border-amber-300/30 bg-amber-300/10">
              <Checkbox id="Recurring invoice" />
              <div className="flex-1 flex justify-between items-center">
                <div>
                  <Label
                    htmlFor={"Recurring invoice"}
                    className="text-base font-semibold cursor-pointer"
                  >
                    Recurring invoice
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Automatically generate this invoice on a schedule
                  </p>
                </div>
                <Badge className="px-2 text-amber-700 bg-amber-300/55">
                  Pro Feature
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Client Selection */}
      <Card className="p-4">
        <div>
          <h2 className="mb-4 text-lg font-bold text-foreground">
            Client Selection
          </h2>
          <p className="text-[14px] text-gray-400">
            Select Client * <small>(Required to proceed)</small>
          </p>
          <div className="space-y-4 mt-1">
            <Select
              value={selectedClient?.id || ""}
              onValueChange={(value) => handleClientSelect(value)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Client" />
              </SelectTrigger>
              <SelectContent>
                {CLIENTS?.map((c, i) => (
                  <SelectItem key={i} value={c?.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedClient && (
              <div className="flex justify-between rounded-lg bg-green-50 p-4 border border-green-200">
                <div>
                  <div className="font-semibold text-green-900">
                    {selectedClient.name}
                  </div>
                  <div className="text-sm text-green-700">
                    {selectedClient.contact} • {selectedClient.email}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="mt-2 text-sm text-green-600 hover:text-green-700 font-medium"
                >
                  ✕
                </button>
              </div>
            )}

            {/* <div className="relative">
            <Button
              variant="outline"
              className="w-full justify-between text-foreground hover:bg-muted bg-transparent"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              {searchClient}
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </Button>
            {openDropdown && (
              <div className="absolute z-10 top-full mt-2 w-full bg-background border rounded-lg shadow-lg">
                {CLIENTS.map((client) => (
                  <button
                    key={client.id}
                    onClick={() => handleClientSelect(client)}
                    className="w-full text-left px-4 py-3 hover:bg-muted transition-colors border-b last:border-0"
                  >
                    <div className="font-medium text-foreground">
                      {client.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {client.contact} • {client.email}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selectedClient && (
            <div className="rounded-lg bg-green-50 p-4 border border-green-200">
              <div className="font-semibold text-green-900">
                {selectedClient.name}
              </div>
              <div className="text-sm text-green-700">
                {selectedClient.contact} • {selectedClient.email}
              </div>
              <button
                onClick={() => {
                  setSelectedClient(null);
                  setSearchClient("");
                  onUpdate({ client: null });
                }}
                className="mt-2 text-sm text-green-600 hover:text-green-700 font-medium"
              >
                ✕ Change
              </button>
            </div>
          )} */}
          </div>
        </div>
      </Card>

      {/* Projects */}
      <Card className="p-4">
        <div>
          <h2 className="mb-4 text-lg font-bold text-foreground">Projects</h2>
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-muted-foreground">
              Select projects to include in this invoice
            </p>
            <Button
              onClick={() => {
                setIsSelectedAllProject((prev) => !prev);
                handleSelectAllProject(!isSelectedAllProject);
              }}
              variant={`${!isSelectedAllProject ? "outline" : "default"}`}
            >
              Select All
            </Button>
          </div>
          <div className="rounded-lg border">
            <Table>
              <TableHeader className="bg-gray-100">
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>PROJECT</TableHead>
                  <TableHead>UNINVOICED HOURS</TableHead>
                  <TableHead>UNINVOICED AMOUNT</TableHead>
                  <TableHead>UNINVOICED EXPENSES</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PROJECTS.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedProjects.includes(project.id)}
                        onCheckedChange={() => handleProjectToggle(project.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-foreground">
                        {project.name}
                      </div>
                      <Badge variant="outline" className="mt-1">
                        <span className="text-green-500">●</span>{" "}
                        {project.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{project.hours}h</TableCell>
                    <TableCell>${project.amount.toFixed(2)}</TableCell>
                    <TableCell>${project.expenses.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-6 border border-blue-200">
            <div className="text-sm font-bold text-blue-900 mb-3">
              Preview: What will be included
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="font-bold text-lg text-blue-900">
                  {totalHours.toFixed(1)}
                </div>
                <div className="text-sm text-blue-700">
                  hours from {selectedProjects.length} project
                  {selectedProjects.length !== 1 ? "s" : ""}
                </div>
              </div>
              <div>
                <div className="font-bold text-lg text-blue-900">
                  ${totalAmount.toFixed(2)}
                </div>
                <div className="text-sm text-blue-700">billable amount</div>
              </div>
              <div>
                <div className="font-bold text-lg text-blue-900">
                  ${totalExpenses.toFixed(2)}
                </div>
                <div className="text-sm text-blue-700">in expenses</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Time & Expense Settings */}
      <div>
        <h2 className="mb-6 text-lg font-bold text-foreground">
          Time & Expense Settings
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 border">
            <h3 className="flex items-center gap-2 mb-4 font-bold text-foreground">
              Hours to Include
              <CircleQuestionMarkIcon
                size={14}
                className="text-muted-foreground"
              />
            </h3>
            <div className="space-y-3">
              <RadioGroup>
                {INCLUDE_HOURS?.map(({ value, label, desc }) => (
                  <label
                    key={value}
                    className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem
                      value={value}
                      id={`hours-${value}`}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor={`hours-${value}`}
                        className="font-medium cursor-pointer text-foreground"
                      >
                        {label}
                      </Label>
                      <p className="text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </Card>

          <Card className="p-6 border">
            <h3 className="flex items-center gap-2 mb-4 font-bold text-foreground">
              Hours Display
              <CircleQuestionMarkIcon
                size={14}
                className="text-muted-foreground"
              />
            </h3>
            <div className="space-y-2">
              <RadioGroup>
                {DISPLAY_HOURS.map((format) => (
                  <label
                    key={format?.id}
                    className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem value={format?.title} id={format?.id} />
                    <div>
                      <Label
                        htmlFor={`hours-${format}`}
                        className="font-medium cursor-pointer text-foreground capitalize"
                      >
                        {format?.title}
                      </Label>
                      <small className="text-muted-foreground">
                        {format?.description}
                      </small>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </Card>

          <Card className="p-6 border">
            <h3 className="flex items-center gap-2 mb-4 font-bold text-foreground">
              Expenses to Include
              <CircleQuestionMarkIcon
                size={14}
                className="text-muted-foreground"
              />
            </h3>
            <div className="space-y-3">
              <RadioGroup>
                {INCLUDE_EXPENSES.map(({ value, label, desc }) => (
                  <label
                    key={value}
                    className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem
                      value={value}
                      id={`expenses-${value}`}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor={`expenses-${value}`}
                        className="font-medium cursor-pointer text-foreground"
                      >
                        {label}
                      </Label>
                      <p className="text-sm text-muted-foreground">{desc}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </Card>
          <Card className="p-6 border">
            <h3 className="flex items-center gap-2 mb-4 mt-6 font-bold text-foreground">
              Expenses Display{" "}
              <CircleQuestionMarkIcon
                size={14}
                className="text-muted-foreground"
              />
            </h3>
            <div className="space-y-2">
              <RadioGroup>
                {DISPLAY_EXPENSES.map((format) => (
                  <label
                    key={format?.id}
                    className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <RadioGroupItem value={format?.title} id={format?.id} />
                    <div>
                      <Label
                        htmlFor={`hours-${format}`}
                        className="font-medium cursor-pointer text-foreground capitalize"
                      >
                        {format?.title}
                      </Label>
                      <small className="text-muted-foreground">
                        {format?.description}
                      </small>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
