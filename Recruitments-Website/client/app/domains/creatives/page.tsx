"use client";

import { useState, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SecureInput, SecureTextarea } from "@/components/ui/secure-input";
import { ProgressSidebar } from "@/components/ui/progress-sidebar";
import { creativesFormConfig, Question } from "@/lib/form-configs";
import { generateReviewSections } from "@/lib/form-review-utils";
import { ReviewSection } from "@/components/ui/review-section";
import {
  Palette,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { apiClient } from "@/lib/api";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useFormSecurity } from "@/lib/hooks/useFormSecurity";

export default function CreativesForm() {
  const RECRUITMENTS_CLOSED = true;
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  
  // Apply form security measures
  useFormSecurity();

  // Filter steps based on selected fields
  const getFilteredSteps = useCallback(() => {
    const selectedFields = formData.interestedFields
      ? formData.interestedFields.split(",")
      : [];

    return creativesFormConfig.steps.filter((step) => {
      // Always show basic steps
      if (
        step.id === "your-details" ||
        step.id === "field-selection" ||
        step.id === "application-review"
      ) {
        return true;
      }

      // Show field-specific steps only if that field is selected
      if (
        step.id === "web-design-questions" &&
        selectedFields.includes("web-design")
      ) {
        return true;
      }

      if (
        step.id === "graphic-design-questions" &&
        selectedFields.includes("graphic-design")
      ) {
        return true;
      }

      if (
        step.id === "photography-videography-questions" &&
        selectedFields.includes("photography-videography")
      ) {
        return true;
      }

      return false;
    });
  }, [formData.interestedFields]);

  const filteredSteps = useMemo(() => getFilteredSteps(), [getFilteredSteps]);

  // Filter questions based on year of study and selected fields
  const getFilteredQuestions = useCallback(
    (questions: Question[]) => {
      const selectedFields = formData.interestedFields
        ? formData.interestedFields.split(",")
        : [];
      const yearOfStudy = Number(formData.yearOfStudy);

      return questions.filter((question) => {
        // If question has showForYears filter, check if current year matches
        if (
          question.showForYears &&
          !question.showForYears.includes(yearOfStudy)
        ) {
          return false;
        }

        // If question has showForFields filter, check if any selected field matches
        if (question.showForFields) {
          return question.showForFields.some((field: string) =>
            selectedFields.includes(field)
          );
        }

        return true;
      });
    },
    [formData.interestedFields, formData.yearOfStudy]
  );

  // Calculate step completion status
  const isStepCompleted = useCallback(
    (stepIndex: number) => {
      if (stepIndex >= currentStep) return false; // Future steps are not completed

      const step = filteredSteps[stepIndex];
      if (!step || step.id === "application-review") return false; // Review step is never "completed"

      const stepQuestions = getFilteredQuestions(step.questions);
      const requiredQuestions = stepQuestions.filter((q) => q.required);

      return requiredQuestions.every((question) => {
        const value = formData[question.id];
        return value && (typeof value !== "string" || value.trim() !== "");
      });
    },
    [currentStep, filteredSteps, formData, getFilteredQuestions]
  );

  const steps = useMemo(() => {
    return filteredSteps.map((step, index) => ({
      id: step.id,
      title: step.title,
      isCompleted: isStepCompleted(index),
      isCurrent: index === currentStep,
    }));
  }, [filteredSteps, currentStep, isStepCompleted]);

  const currentStepConfig = filteredSteps[currentStep];

  const filteredQuestions = currentStepConfig
    ? getFilteredQuestions(currentStepConfig.questions)
    : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const responses: Record<string, string> = {};
      Object.keys(formData).forEach((key) => {
        if (
          ![
            "name",
            "personalEmail",
            "phone",
            "srmEmail",
            "registrationNumber",
            "branch",
            "yearOfStudy",
          ].includes(key)
        ) {
          const val = formData[key];
          if (val !== undefined && val !== null && val !== "")
            responses[key] = String(val);
        }
      });

      await apiClient.registerUser({
        name: formData.name as string,
        email: formData.personalEmail as string,
        phone: formData.phone as string,
        srmEmail: formData.srmEmail as string,
        regNo: formData.registrationNumber as string,
        branch: formData.branch as string,
        department: formData.department as string,
        yearOfStudy: Number(formData.yearOfStudy),
        domain: "Creatives",
        linkedinLink: (formData.linkedinLink as string) || undefined,
        responses,
      });

      router.push("/thank-you");
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Submission failed";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (
    questionId: string,
    value: string,
    checked: boolean
  ) => {
    const currentValues = formData[questionId]
      ? formData[questionId].split(",")
      : [];
    let newValues;

    if (checked) {
      newValues = [...currentValues, value];
    } else {
      newValues = currentValues.filter((v) => v !== value);
    }

    const newFormData = {
      ...formData,
      [questionId]: newValues.join(","),
    };

    setFormData(newFormData);

    // If this is the field selection and we're currently on a step that might be filtered out,
    // move to a safe step
    if (questionId === "interestedFields") {
      // Get the new filtered steps based on the updated selection
      const selectedFields = newValues;
      const newFilteredSteps = creativesFormConfig.steps.filter((step) => {
        if (
          step.id === "your-details" ||
          step.id === "field-selection" ||
          step.id === "application-review"
        ) {
          return true;
        }

        if (
          step.id === "web-design-questions" &&
          selectedFields.includes("web-design")
        ) {
          return true;
        }

        if (
          step.id === "graphic-design-questions" &&
          selectedFields.includes("graphic-design")
        ) {
          return true;
        }

        if (
          step.id === "photography-videography-questions" &&
          selectedFields.includes("photography-videography")
        ) {
          return true;
        }

        return false;
      });

      // If current step is no longer in the filtered steps, move to field-selection step
      const currentStepId = filteredSteps[currentStep]?.id;
      const isCurrentStepStillValid = newFilteredSteps.some(
        (step) => step.id === currentStepId
      );

      if (!isCurrentStepStillValid) {
        // Find the field-selection step index in the new filtered steps
        const fieldSelectionIndex = newFilteredSteps.findIndex(
          (step) => step.id === "field-selection"
        );
        if (fieldSelectionIndex !== -1) {
          setCurrentStep(fieldSelectionIndex);
        }
      }
    }
  };

  // Validate current step before proceeding
  const validateCurrentStep = () => {
    const requiredQuestions = filteredQuestions.filter((q) => q.required);

    for (const question of requiredQuestions) {
      const value = formData[question.id as keyof typeof formData];
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) {
      setError(
        "Please fill in all required fields before proceeding to the next step."
      );
      return;
    }

    if (currentStep < filteredSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setError(""); // Clear any previous errors
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setError(""); // Clear any previous errors
    }
  };

  const handleStepClick = (stepIndex: number) => {
    // Only allow going to previous steps or current step
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
      setError(""); // Clear any previous errors
    } else {
      setError(
        "Please complete the current step before proceeding to the next step."
      );
    }
  };

  const renderQuestion = (question: {
    id: string;
    label: string;
    type: string;
    placeholder?: string;
    required: boolean;
    inputType?: string;
    pattern?: string;
    options?: Array<{ label: string; value: string | number }>;
  }) => {
    const commonProps = {
      id: question.id,
      name: question.id,
      value: formData[question.id] || "",
      onChange: handleChange,
      required: question.required,
      className: "mt-1",
      placeholder: question.placeholder,
    };

    if (question.type === "input") {
      return (
        <SecureInput
          {...commonProps}
          type={question.inputType || "text"}
          pattern={question.pattern}
        />
      );
    } else if (question.type === "textarea") {
      return <SecureTextarea {...commonProps} rows={4} />;
    } else if (question.type === "select") {
      return (
        <div className="relative mt-1">
          <select
            id={question.id}
            name={question.id}
            value={formData[question.id] || ""}
            onChange={handleChange}
            required={question.required}
            className="h-10 w-full rounded-md border border-input bg-background px-3 pr-10 text-sm appearance-none focus:outline-none focus:ring-1 focus:ring-ring hover:border-foreground/30 transition-colors"
          >
            <option value="" disabled>
              Select an option
            </option>
            {(question.options || []).map(
              (opt: { label: string; value: string | number }) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              )
            )}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      );
    } else if (question.type === "checkbox") {
      const selectedValues = formData[question.id]
        ? formData[question.id].split(",")
        : [];
      return (
        <div className="mt-1 space-y-2">
          {(question.options || []).map(
            (opt: { label: string; value: string | number }) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={`${question.id}-${opt.value}`}
                  checked={selectedValues.includes(String(opt.value))}
                  onChange={(e) =>
                    handleCheckboxChange(
                      question.id,
                      String(opt.value),
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <label
                  htmlFor={`${question.id}-${opt.value}`}
                  className="text-sm"
                >
                  {opt.label}
                </label>
              </div>
            )
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image
                src="/Logo Light Narrow.svg"
                alt="HackerRank"
                width={32}
                height={32}
                className="h-8"
              />
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col lg:flex-row items-stretch min-h-[calc(100vh-64px)]">
        {/* Full-height divider under navbar (lg+) */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 left-64 w-px bg-border"
          aria-hidden
        />
        {/* Progress Sidebar */}
        <div className="lg:w-64 flex flex-col h-full">
          <ProgressSidebar
            steps={steps}
            currentStep={currentStep}
            onStepClick={handleStepClick}
            className="lg:block"
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="mx-auto mb-4 p-4 bg-purple-500/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <Palette className="h-8 w-8 text-purple-500" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Creatives Domain Application
                </h1>
                <p className="text-muted-foreground mt-2">
                  {currentStepConfig?.title || "Loading..."}
                </p>
              </div>

              {error && (
                <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md mb-4">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6 secure-form">
                {currentStepConfig &&
                currentStepConfig.id === "application-review" ? (
                  <ReviewSection
                    sections={generateReviewSections(
                      creativesFormConfig,
                      formData,
                      formData.interestedFields
                        ? formData.interestedFields.split(",")
                        : undefined
                    )}
                  />
                ) : currentStepConfig &&
                  currentStepConfig.id === "your-details" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredQuestions.map((question) => (
                      <div key={String(question.id)}>
                        <Label htmlFor={String(question.id)}>
                          {String(question.label)}{" "}
                          {Boolean(question.required) && "*"}
                        </Label>
                        {renderQuestion(
                          question as unknown as Parameters<
                            typeof renderQuestion
                          >[0]
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  filteredQuestions.map((question) => (
                    <div key={String(question.id)}>
                      <Label htmlFor={String(question.id)}>
                        {String(question.label)}{" "}
                        {Boolean(question.required) && "*"}
                      </Label>
                      {renderQuestion(
                        question as unknown as Parameters<
                          typeof renderQuestion
                        >[0]
                      )}
                    </div>
                  ))
                )}

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="flex items-center order-2 sm:order-1"
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>

                  <div className="flex space-x-4 order-1 sm:order-2">
                    {currentStep < filteredSteps.length - 1 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        className="bg-purple-600 hover:bg-purple-700 flex items-center w-full sm:w-auto"
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        className="bg-purple-600 hover:bg-purple-700 px-8 py-3 text-lg w-full sm:w-auto"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        {RECRUITMENTS_CLOSED && (
          <div className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-md">
            <div className="mx-4 max-w-lg rounded-lg border border-border bg-card p-6 text-center shadow-xl">
              <div className="text-2xl font-semibold text-foreground">Recruitments are closed</div>
              <p className="mt-2 text-muted-foreground">recruitments are currently closed for this year . follow our instagram for future events</p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <Link href="/">
                  <Button variant="outline">Go to Home</Button>
                </Link>
                <Link href="https://www.instagram.com/hrcc.srm" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-pink-600 hover:bg-pink-700">Follow on Instagram</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
