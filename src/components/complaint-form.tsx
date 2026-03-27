"use client";

import React, { useRef, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import {
  ALLOWED_COMPLAINT_FILE_TYPES,
  COMPLAINT_FILE_ACCEPT,
  MAX_COMPLAINT_FILE_SIZE_BYTES,
} from "@/lib/complaint-attachments";

export type ComplaintFormInput = {
  operatorId: Id<"operators">;
  category:
    | "NETWORK_OUTAGE"
    | "BILLING_DISPUTE"
    | "POOR_CALL_QUALITY"
    | "SERVICE_ACTIVATION_DELAY";
  description?: string;
  consumerFirstName: string;
  consumerLastName: string;
  consumerEmail: string;
  consumerPhone: string;
  complaintDocument?: File;
  evidenceDocument?: File;
};

type ComplaintFileField = "complaintDocument" | "evidenceDocument";
type ComplaintSelectField = "category" | "operatorId";
type UploadedComplaintFile = {
  storageId: Id<"_storage">;
  fileName: string;
};
type UploadResult = {
  storageId: Id<"_storage">;
};
type ComplaintSelectErrors = Partial<Record<ComplaintSelectField, string>>;
type ValidatedComplaintSelections = {
  operatorId: Id<"operators">;
  operatorName: string;
  category: ComplaintFormInput["category"];
};

function validateComplaintFile(file: File): string | null {
  if (
    !ALLOWED_COMPLAINT_FILE_TYPES.includes(
      file.type as (typeof ALLOWED_COMPLAINT_FILE_TYPES)[number],
    )
  ) {
    return "Allowed file types are PDF, DOC, and DOCX only.";
  }

  if (file.size > MAX_COMPLAINT_FILE_SIZE_BYTES) {
    return "File size must be 2 MB or less.";
  }

  return null;
}

async function uploadFileToConvex(uploadUrl: string, file: File): Promise<UploadResult> {
  const response = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "Content-Type": file.type || "application/octet-stream",
    },
    body: file,
  });

  if (!response.ok) {
    throw new Error("Failed to upload file to Convex storage.");
  }

  return (await response.json()) as UploadResult;
}

async function sendComplaintNotificationEmail(payload: {
  referenceNumber: string;
  trackingToken: string;
  operatorName: string;
  category: ComplaintFormInput["category"];
  description?: string | null;
  consumerFirstName?: string | null;
  consumerLastName?: string | null;
  consumerEmail?: string | null;
  consumerPhone?: string | null;
}) {
  const response = await fetch("/api/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Email notification failed: ${response.status}${errorText ? ` ${errorText}` : ""}`,
    );
  }

  return response.json();
}

export function ComplaintForm() {
  const operators = useQuery(api.public.complaints.listComplaintOperators, {});
  const [formData, setFormData] = useState<Partial<ComplaintFormInput>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<string | null>(null);
  const [selectErrors, setSelectErrors] = useState<ComplaintSelectErrors>({});
  const [fileErrors, setFileErrors] = useState<Partial<Record<ComplaintFileField, string>>>({});
  const complaintDocumentRef = useRef<HTMLInputElement | null>(null);
  const evidenceDocumentRef = useRef<HTMLInputElement | null>(null);
  const generateComplaintUploadUrl = useMutation(
    api.public.complaints.generateComplaintUploadUrl,
  );
  const createComplaint = useMutation(api.public.complaints.createComplaint);
  const selectedOperator =
    operators?.find((operator) => operator.operatorId === formData.operatorId) ?? null;
  const areRequiredTextFieldsFilled = Boolean(
    formData.consumerFirstName?.trim() &&
      formData.consumerLastName?.trim() &&
      formData.consumerEmail?.trim() &&
      formData.consumerPhone?.trim(),
  );
  const isSubmitDisabled =
    isSubmitting ||
    operators === undefined ||
    operators.length === 0 ||
    !areRequiredTextFieldsFilled ||
    !formData.category ||
    !selectedOperator ||
    !formData.complaintDocument;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (category: ComplaintFormInput["category"]) => {
    setFormData((prev) => ({ ...prev, category }));
    setSelectErrors((prev) => ({ ...prev, category: undefined }));
  };

  const handleOperatorChange = (operatorId: Id<"operators">) => {
    setFormData((prev) => ({ ...prev, operatorId }));
    setSelectErrors((prev) => ({ ...prev, operatorId: undefined }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: ComplaintFileField,
  ) => {
    const file = e.target.files?.[0];

    if (!file) {
      setFileErrors((prev) => ({ ...prev, [fieldName]: undefined }));
      setFormData((prev) => ({ ...prev, [fieldName]: undefined }));
      return;
    }

    const validationError = validateComplaintFile(file);
    if (validationError) {
      setFileErrors((prev) => ({
        ...prev,
        [fieldName]: validationError,
      }));
      setFormData((prev) => ({ ...prev, [fieldName]: undefined }));
      e.target.value = "";
      return;
    }

    setFileErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    setFormData((prev) => ({ ...prev, [fieldName]: file }));
  };

  const resetForm = () => {
    setFormData({});
    setSelectErrors({});
    setFileErrors({});
    if (complaintDocumentRef.current) {
      complaintDocumentRef.current.value = "";
    }
    if (evidenceDocumentRef.current) {
      evidenceDocumentRef.current.value = "";
    }
  };

  const uploadSelectedFile = async (
    file?: File,
  ): Promise<UploadedComplaintFile | undefined> => {
    if (!file) {
      return undefined;
    }

    const uploadUrl = await generateComplaintUploadUrl({});
    const upload = await uploadFileToConvex(uploadUrl, file);

    return {
      storageId: upload.storageId,
      fileName: file.name,
    };
  };

  const validateRequiredSelections = (): ValidatedComplaintSelections | null => {
    const nextErrors: ComplaintSelectErrors = {};

    if (!formData.category) {
      nextErrors.category = "Please select a complaint category.";
    }

    if (operators === undefined) {
      nextErrors.operatorId = "The company list is still loading. Please wait a moment.";
    } else if (operators.length === 0) {
      nextErrors.operatorId = "No companies are available for selection right now.";
    } else if (!formData.operatorId) {
      nextErrors.operatorId = "Please select the company being complained against.";
    }

    if (operators !== undefined && formData.operatorId && !selectedOperator) {
      nextErrors.operatorId = "Please select a valid company being complained against.";
    }

    setSelectErrors(nextErrors);

    if (
      Object.keys(nextErrors).length > 0 ||
      !formData.category ||
      !formData.operatorId ||
      !selectedOperator
    ) {
      return null;
    }

    return {
      operatorId: formData.operatorId,
      operatorName: selectedOperator.name,
      category: formData.category,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionFeedback(null);

    const validatedSelections = validateRequiredSelections();
    if (!validatedSelections) {
      setSubmissionFeedback("Please complete all required dropdown fields before submitting.");
      return;
    }

    if (!formData.complaintDocument) {
      setFileErrors((prev) => ({
        ...prev,
        complaintDocument: "Complaint document is required.",
      }));
      return;
    }

    setIsSubmitting(true);

    try {
      const complaintDocument = await uploadSelectedFile(formData.complaintDocument);
      const evidenceDocument = await uploadSelectedFile(formData.evidenceDocument);

      if (!complaintDocument) {
        throw new Error("Complaint document upload did not return a document id.");
      }

      const result = await createComplaint({
        operatorId: validatedSelections.operatorId,
        category: validatedSelections.category,
        description: formData.description,
        consumerFirstName: formData.consumerFirstName ?? "",
        consumerLastName: formData.consumerLastName ?? "",
        consumerEmail: formData.consumerEmail ?? "",
        consumerPhone: formData.consumerPhone ?? "",
        complaintDocument,
        evidenceDocument,
      });

      try {
        await sendComplaintNotificationEmail({
          referenceNumber: result.referenceNumber,
          trackingToken: result.trackingToken,
          operatorName: validatedSelections.operatorName,
          category: validatedSelections.category,
          description: formData.description ?? null,
          consumerFirstName: formData.consumerFirstName ?? null,
          consumerLastName: formData.consumerLastName ?? null,
          consumerEmail: formData.consumerEmail ?? null,
          consumerPhone: formData.consumerPhone ?? null,
        });
        setSubmissionFeedback(
          `Complaint submitted successfully. Reference: ${result.referenceNumber}. A confirmation email has been sent to ${formData.consumerEmail ?? "your email address"}.`,
        );
      } catch (emailError) {
        console.error("Complaint saved but email notification failed", emailError);
        setSubmissionFeedback(
          `Complaint submitted successfully. Reference: ${result.referenceNumber}. We saved your complaint, but could not send the confirmation email right now.`,
        );
      }

      resetForm();
    } catch (error) {
      console.error("Failed to submit complaint", error);
      setSubmissionFeedback("We could not submit your complaint right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md border">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Consumer Complaint Form</h2>
          <p className="text-sm text-slate-500 mt-1">Lodge a formal complaint regarding telecommunications or internet services.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="text-sm">Complaint Policy</Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Complaints - BOCRA Policies</DialogTitle>
              <DialogDescription asChild>
                <div className="mt-4 space-y-4 text-sm text-slate-700 leading-relaxed text-left">
                  <p>
                    The BOCRA investigates complaints on the facts provided by both parties (the Service provider and the complainant), and it will reach a resolution based on the telecommunications Act [CAP 72:03] and what we consider to be fair and reasonable under the circumstances.
                  </p>
                  <p>
                    The BOCRA handles complaints on an array of issues that include but are not limited to the following:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Billing</li>
                    <li>Failure to provide or repair telecommunications equipment and Internet service</li>
                    <li>Interconnection problems</li>
                    <li>Delays in repairing and connecting service to customers</li>
                    <li>Fault repairs</li>
                    <li>Mobile phones problems</li>
                    <li>Internet access contracts</li>
                  </ul>
                  <p>
                    The BOCRA will need cooperation and assistance to ensure that the process is as effective and fast as possible. The Complainant should think about what the end results of the investigation should be whether, a formal apology, an explanation, financial compensation or simply ensuring that the problem never happens again from the service providers.
                  </p>
                  <p>
                    The complainant should think about their argument and weigh up the evidence on their side. If the complainant does not have enough information or evidence it might be difficult to achieve this results, and the complainant should be willing to compromise if need be.
                  </p>
                  <p>
                    The BOCRA will make an independent assessment of the complaint. The complaint will be attended to within two days of receipt of the letter, fax or email and for complex complaint that may take longer time to resolve the complainant will be kept informed about the progress.
                  </p>
                  <h4 className="font-semibold text-slate-900 mt-6">Remember Before Complaining To The BOCRA</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Try to resolve the problem directly with your service providers, speak to customers service manager or any senior representative of the company and written complaints are vital and please keep copies.</li>
                    <li>Get the full name(s), position of the customer service manager and make notes of key points discussed. Always record the time and date of the conversation.</li>
                    <li>Always have with you relevant papers such as contract, bills and correspondence document that you consider being your evidence, and do not send original documents to the unit of consumer affairs.</li>
                    <li>When you lodge a complaint with the BOCRA you will be required to provide some personal information that will be made available to the service provider. If you wish to remain anonymous or withhold personal information the BOCRA may not be able to assist you.</li>
                  </ul>
                  <div className="bg-slate-50 p-4 rounded-md mt-6 border">
                    <h5 className="font-semibold text-slate-900">If you would like to complain to BOCRA write to:</h5>
                    <address className="not-italic mt-2 text-slate-600">
                      The Chief Executive<br />
                      Botswana Communications Regulatory Authority<br />
                      Private Bag 00495<br />
                      Gaborone
                    </address>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="consumerFirstName">First Name <span className="text-red-500">*</span></Label>
            <Input 
              id="consumerFirstName" 
              name="consumerFirstName" 
              placeholder="John" 
              value={formData.consumerFirstName || ""} 
              onChange={handleInputChange} 
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="consumerLastName">Last Name <span className="text-red-500">*</span></Label>
            <Input 
              id="consumerLastName" 
              name="consumerLastName" 
              placeholder="Doe" 
              value={formData.consumerLastName || ""} 
              onChange={handleInputChange} 
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="consumerEmail">Email Address <span className="text-red-500">*</span></Label>
            <Input 
              id="consumerEmail" 
              name="consumerEmail" 
              type="email" 
              placeholder="john@example.com" 
              value={formData.consumerEmail || ""} 
              onChange={handleInputChange} 
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="consumerPhone">Phone Number <span className="text-red-500">*</span></Label>
            <Input 
              id="consumerPhone" 
              name="consumerPhone" 
              placeholder="+267 71234567" 
              value={formData.consumerPhone || ""} 
              onChange={handleInputChange} 
              required
            />
          </div>

        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">Complaint Category <span className="text-red-500">*</span></Label>
            <Select
              onValueChange={(val) => handleCategoryChange(val as ComplaintFormInput["category"])}
              value={formData.category || undefined}
              disabled={isSubmitting}
            >
              <SelectTrigger
                id="category"
                aria-invalid={selectErrors.category ? true : undefined}
                aria-describedby={selectErrors.category ? "category-error" : undefined}
                className={selectErrors.category ? "border-red-500 focus-visible:ring-red-500" : undefined}
              >
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NETWORK_OUTAGE">Network Outage</SelectItem>
                <SelectItem value="BILLING_DISPUTE">Billing Dispute</SelectItem>
                <SelectItem value="POOR_CALL_QUALITY">Poor Call Quality</SelectItem>
                <SelectItem value="SERVICE_ACTIVATION_DELAY">Service Activation Delay</SelectItem>
              </SelectContent>
            </Select>
            {selectErrors.category ? (
              <p id="category-error" className="text-sm text-red-600">
                {selectErrors.category}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="operatorId">Company Being Complained Against <span className="text-red-500">*</span></Label>
            <Select
              onValueChange={(val) => handleOperatorChange(val as Id<"operators">)}
              value={formData.operatorId || undefined}
              disabled={isSubmitting || operators === undefined || operators.length === 0}
            >
              <SelectTrigger
                id="operatorId"
                aria-invalid={selectErrors.operatorId ? true : undefined}
                aria-describedby={selectErrors.operatorId ? "operator-error" : undefined}
                className={selectErrors.operatorId ? "border-red-500 focus-visible:ring-red-500" : undefined}
              >
                <SelectValue
                  placeholder={
                    operators === undefined
                      ? "Loading companies..."
                      : operators.length === 0
                        ? "No companies available"
                        : "Select the company"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {(operators ?? []).map((operator) => (
                  <SelectItem key={operator.operatorId} value={operator.operatorId}>
                    {operator.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectErrors.operatorId ? (
              <p id="operator-error" className="text-sm text-red-600">
                {selectErrors.operatorId}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Short Description</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Write a brief summary of the complaint."
            rows={4}
            value={formData.description || ""}
            onChange={handleInputChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <Label htmlFor="complaintDocument">Complaint Document <span className="text-red-500">*</span></Label>
            <Input 
              ref={complaintDocumentRef}
              id="complaintDocument" 
              type="file"
              accept={COMPLAINT_FILE_ACCEPT}
              onChange={(e) => handleFileChange(e, "complaintDocument")} 
              className="cursor-pointer file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
              required
            />
            <p className="text-xs text-slate-500">
              Allowed: PDF, DOC, DOCX. Maximum size: 2 MB.
            </p>
            {fileErrors.complaintDocument ? (
              <p className="text-sm text-red-600">{fileErrors.complaintDocument}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="evidenceDocument">Evidence Document (Optional)</Label>
            <Input 
              ref={evidenceDocumentRef}
              id="evidenceDocument" 
              type="file"
              accept={COMPLAINT_FILE_ACCEPT}
              onChange={(e) => handleFileChange(e, "evidenceDocument")} 
              className="cursor-pointer file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
            />
            <p className="text-xs text-slate-500">
              Allowed: PDF, DOC, DOCX. Maximum size: 2 MB.
            </p>
            {fileErrors.evidenceDocument ? (
              <p className="text-sm text-red-600">{fileErrors.evidenceDocument}</p>
            ) : null}
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Complaint details and any selected attachments will be uploaded to Convex when you submit.
        </p>

        {submissionFeedback ? (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            {submissionFeedback}
          </div>
        ) : null}

        <div className="pt-4 flex justify-end">
          <Button
            type="submit"
            size="lg"
            className="w-full md:w-auto"
            disabled={isSubmitDisabled}
          >
            {operators === undefined ? "Loading companies..." : isSubmitting ? "Submitting..." : "Submit Complaint"}
          </Button>
        </div>
      </form>
    </div>
  );
}
