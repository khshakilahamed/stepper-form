"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SetupStep } from "./steps/setup-step";
import { DetailsStep } from "./steps/details-step";
import { ReviewStep } from "./steps/review-step";
import { SendStep } from "./steps/send-step";
import type { InvoiceData } from "@/types/invoice";

const STEPS = [
  { label: "Setup", id: "setup" },
  { label: "Details", id: "details" },
  { label: "Review", id: "review" },
  { label: "Send", id: "send" },
];

const defaultData: InvoiceData = {
  invoiceType: "Tracked time & expenses (T&M)",
  client: null,
  projects: [],
  hoursSettings: {
    includeHours: "all",
    displayFormat: "By Project",
  },
  expensesSettings: {
    includeExpenses: "all",
    displayFormat: "By Project",
  },
  invoiceDetails: {
    invoiceId: "INV-202511-678",
    poNumber: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date().toISOString().split("T")[0],
    paymentTerms: "Net 30",
    subject: "",
  },
  lineItems: [],
  invoiceNotes: {
    termsConditions: "",
    thankYouMessage: "Thank you for your business!",
    remittanceInfo: "",
    showTerms: true,
    showThankYou: true,
    showRemittance: true,
  },
  sendInfo: {
    sendAs: "Pitec Clinical <billing@pitecclinical.com>",
    recipients: "",
    subject: "",
    message: "",
    includePdf: true,
  },
};

export function InvoiceStepper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultData);

  console.log("invoiceData: ", invoiceData);

  const progress = ((currentStep + 1) / STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleUpdateData = (updates: Partial<InvoiceData>) => {
    setInvoiceData((prev) => ({ ...prev, ...updates }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <SetupStep data={invoiceData} onUpdate={handleUpdateData} />;
      case 1:
        return <DetailsStep data={invoiceData} onUpdate={handleUpdateData} />;
      case 2:
        return <ReviewStep data={invoiceData} />;
      case 3:
        return <SendStep data={invoiceData} setCurrentStep={setCurrentStep} onUpdate={handleUpdateData} />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-foreground">Create Invoice</h1>
          <span className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {STEPS.length}
          </span>
        </div>
        <div className="flex items-center justify-between">
          {
            STEPS?.map((st, i) => <p key={st?.id} className={`${currentStep >= i && "text-primary"}`}>{st?.label}</p>)
          }
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* <div className="mb-8 flex flex-wrap gap-4 items-center">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all ${
                index <= currentStep
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {index + 1}
            </div>
            <span
              className={`text-sm font-semibold whitespace-nowrap ${
                index === currentStep
                  ? "text-primary"
                  : index < currentStep
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
            {index < STEPS.length - 1 && (
              <div
                className={`hidden sm:block h-1 w-12 mx-1 transition-all ${
                  index < currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div> */}

      <div>{renderStep()}</div>

      {currentStep !== STEPS.length-1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-3">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="w-full sm:w-auto bg-transparent"
          >
            ← Previous
          </Button>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              disabled={currentStep === STEPS.length - 1}
              className="flex-1 sm:flex-none bg-transparent"
            >
              Save Draft
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentStep === STEPS.length - 1}
              className="flex-1 sm:flex-none"
            >
              Next →
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
