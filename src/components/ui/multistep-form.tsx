import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CheckIcon, ArrowRightIcon } from "lucide-react";

type Step = {
  id: number;
  label: string;
  field: string;
  placeholder: string;
  type: "input" | "textarea";
};

const steps: Step[] = [
  { id: 1, label: "Name", field: "name", placeholder: "Your full name", type: "input" },
  { id: 2, label: "Email", field: "email", placeholder: "you@example.com", type: "input" },
  { id: 3, label: "Message", field: "message", placeholder: "Tell me about your project...", type: "textarea" },
];

export function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  if (isComplete) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
            <CheckIcon className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">Thank you, {formData.name}!</h3>
            <p className="text-muted-foreground">I'll get back to you soon.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-8">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-1">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <button
              onClick={() => index < currentStep && setCurrentStep(index)}
              disabled={index > currentStep}
              className={cn(
                "relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500",
                "disabled:cursor-not-allowed",
                index < currentStep && "bg-muted text-muted-foreground",
                index === currentStep && "bg-foreground text-background shadow-[0_0_20px_-5px_rgba(255,255,255,0.15)]",
                index > currentStep && "bg-muted/50 text-muted-foreground/40"
              )}
            >
              {index < currentStep ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <span className="text-sm font-medium">{step.id}</span>
              )}
            </button>
            {index < steps.length - 1 && (
              <div className="mx-2 h-px w-8 md:w-12 relative overflow-hidden bg-border">
                <div
                  className="absolute inset-y-0 left-0 bg-foreground/50 transition-all duration-700"
                  style={{ width: index < currentStep ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-full bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-foreground/60 transition-all duration-700 ease-out rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Form field */}
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor={currentStepData.field} className="text-foreground">
              {currentStepData.label}
            </Label>
            <span className="text-xs text-muted-foreground">
              {currentStep + 1}/{steps.length}
            </span>
          </div>
          {currentStepData.type === "textarea" ? (
            <Textarea
              id={currentStepData.field}
              placeholder={currentStepData.placeholder}
              value={formData[currentStepData.field] || ""}
              onChange={(e) => handleInputChange(currentStepData.field, e.target.value)}
              autoFocus
              className="min-h-[120px] text-base transition-all duration-500 border-border/50 focus:border-foreground/20 bg-card/50 backdrop-blur-sm"
            />
          ) : (
            <Input
              id={currentStepData.field}
              type={currentStepData.field === "email" ? "email" : "text"}
              placeholder={currentStepData.placeholder}
              value={formData[currentStepData.field] || ""}
              onChange={(e) => handleInputChange(currentStepData.field, e.target.value)}
              autoFocus
              className="h-14 text-base transition-all duration-500 border-border/50 focus:border-foreground/20 bg-card/50 backdrop-blur-sm"
            />
          )}
        </div>

        <Button
          onClick={handleNext}
          disabled={!formData[currentStepData.field]?.trim()}
          className="w-full h-12 gap-2 text-base"
        >
          {currentStep === steps.length - 1 ? "Send Message" : "Continue"}
          <ArrowRightIcon className="h-4 w-4" />
        </Button>

        {currentStep > 0 && (
          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            className="w-full text-center text-sm text-muted-foreground/60 hover:text-foreground/80 transition-all duration-300"
          >
            Go back
          </button>
        )}
      </div>
    </div>
  );
}
