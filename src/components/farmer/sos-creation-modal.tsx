"use client";

import { useState } from "react";
import { useTranslation } from "@/i18n/client";
import { useRouter } from "next/navigation";
import {
  Loader2,
  AlertTriangle,
  ArrowLeft,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { createRequestAction } from "@/actions/request.actions";
import { type AnimalType, type ProblemType } from "@/db/schema/requests";

// Custom rural-friendly SVG icons for livestock
function CowIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 9c-1.5 0-2.5-1-2.5-2.5S4 4 6 5l2 2" />
      <path d="M19 9c1.5 0 2.5-1 2.5-2.5S20 4 18 5l-2 2" />
      <path d="M7 6c0-1.5 1-2.5 2.5-2.5s2 .5 2.5 1.5c.5-1 1-1.5 2.5-1.5S17 4.5 17 6" />
      <path d="M7 8h10c.8 0 1.5.7 1.5 1.5v4c0 3-2 5.5-5 6.5h-3c-3-1-5-3.5-5-6.5v-4C5.5 8.7 6.2 8 7 8z" />
      <ellipse cx="12" cy="16.5" rx="3.5" ry="2" />
      <circle cx="10.5" cy="16.5" r=".75" fill="currentColor" />
      <circle cx="13.5" cy="16.5" r=".75" fill="currentColor" />
      <circle cx="9" cy="11.5" r=".9" fill="currentColor" />
      <circle cx="15" cy="11.5" r=".9" fill="currentColor" />
    </svg>
  );
}

function BuffaloIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 11C2 6 3 3 7 3c2.5 0 4 2 5 4 1-2 2.5-4 5-4 4 0 5 3 3 8" />
      <path d="M8 8h8c.8 0 1.5.7 1.5 1.5v4.5c0 3-2 5-4.5 6h-2c-2.5-1-4.5-3-4.5-6V9.5C6.5 8.7 7.2 8 8 8z" />
      <ellipse cx="12" cy="16.5" rx="3.5" ry="2" />
      <circle cx="10.5" cy="16.5" r=".75" fill="currentColor" />
      <circle cx="13.5" cy="16.5" r=".75" fill="currentColor" />
      <circle cx="9" cy="11.5" r=".9" fill="currentColor" />
      <circle cx="15" cy="11.5" r=".9" fill="currentColor" />
    </svg>
  );
}

function GoatIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 7C8 4 7 3 5 4" />
      <path d="M15 7c1-3 2-4 4-3" />
      <path d="M7 10l-2 1" />
      <path d="M17 10l2 1" />
      <path d="M8 7h8l1 4-2 6-2 1.5h-2L9 17l-2-6 1-4z" />
      <path d="M12 18.5v2" />
      <circle cx="9.5" cy="11" r=".75" fill="currentColor" />
      <circle cx="14.5" cy="11" r=".75" fill="currentColor" />
    </svg>
  );
}

function SheepIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 5a2.5 2.5 0 0 1 6 0 2.5 2.5 0 0 1 4 2 2.5 2.5 0 0 1 1 3.5 2.5 2.5 0 0 1-1 4 2.5 2.5 0 0 1-2 3.5H8a2.5 2.5 0 0 1-2-3.5 2.5 2.5 0 0 1-1-4 2.5 2.5 0 0 1 1-3.5 2.5 2.5 0 0 1 3-2z" />
      <ellipse cx="12" cy="12" rx="3.5" ry="4" fill="currentColor" fillOpacity=".1" />
      <circle cx="10.5" cy="11.5" r=".75" fill="currentColor" />
      <circle cx="13.5" cy="11.5" r=".75" fill="currentColor" />
      <path d="M11 14h2" />
    </svg>
  );
}

function OtherIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3" />
    </svg>
  );
}

function CalvingIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M7 21v-4a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v4" />
      <path d="M10 8h.01" />
      <path d="M14 8h.01" />
      <path d="M10 11c.7.5 1.3.7 2 .7s1.3-.2 2-.7" />
    </svg>
  );
}

function BandageIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="9" width="18" height="6" rx="2" transform="rotate(45 12 12)" />
      <path d="M10.5 13.5l3-3" />
    </svg>
  );
}

function ThermometerIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      <path d="M12 9v5" />
    </svg>
  );
}

function BloatIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M8 12c1.5-2 3-2 4 0s2.5 2 4 0" />
      <path d="M12 7v2" />
      <path d="M12 15v2" />
    </svg>
  );
}

function NotEatingIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 11h16a8 8 0 0 1-16 0z" />
      <line x1="8" y1="5" x2="16" y2="9" />
      <line x1="16" y1="5" x2="8" y2="9" />
    </svg>
  );
}

function MilkStoppedIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 4h8v2H8z" />
      <path d="M7 6h10l1 13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 6z" />
      <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

interface SOSCreationModalProps {
  farmerId: string;
  latitude: string;
  longitude: string;
  locale?: string;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SOSCreationModal({
  farmerId,
  latitude,
  longitude,
  locale = "en",
  trigger,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: SOSCreationModalProps) {
  const dict = useTranslation();
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (newVal: boolean) => {
    if (setControlledOpen) {
      setControlledOpen(newVal);
    }
    setInternalOpen(newVal);
  };

  const [step, setStep] = useState<"animal" | "problem">("animal");
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalType | null>(null);
  const [isDispatching, setIsDispatching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const labels = dict.sosQuick?.labels || {
    cow: { hi: "गाय", en: "Cow" },
    buffalo: { hi: "भैंस", en: "Buffalo" },
    goat: { hi: "बकरी", en: "Goat" },
    sheep: { hi: "भेड़", en: "Sheep" },
    otherAnimal: { hi: "अन्य", en: "Other" },
    calving: { hi: "ब्याना / प्रसव", en: "Calving" },
    injury: { hi: "चोट / घाव", en: "Injury" },
    fever: { hi: "बुखार", en: "Fever" },
    bloat: { hi: "अफारा / पेट फूलना", en: "Bloat" },
    not_eating: { hi: "चारा नहीं खा रहा", en: "Not eating" },
    milk_stopped: { hi: "दूध बंद होना", en: "Milk stopped" },
    otherProblem: { hi: "अन्य", en: "Other" },
  };

  const animalOptions: Array<{
    id: AnimalType;
    labelHi: string;
    labelEn: string;
    icon: React.ReactNode;
  }> = [
      {
        id: "cow",
        labelHi: labels.cow.hi,
        labelEn: labels.cow.en,
        icon: <CowIcon className="w-7 h-7 text-amber-700" />,
      },
      {
        id: "buffalo",
        labelHi: labels.buffalo.hi,
        labelEn: labels.buffalo.en,
        icon: <BuffaloIcon className="w-7 h-7 text-gray-800" />,
      },
      {
        id: "goat",
        labelHi: labels.goat.hi,
        labelEn: labels.goat.en,
        icon: <GoatIcon className="w-7 h-7 text-orange-700" />,
      },
      {
        id: "sheep",
        labelHi: labels.sheep.hi,
        labelEn: labels.sheep.en,
        icon: <SheepIcon className="w-7 h-7 text-slate-700" />,
      },
      {
        id: "other",
        labelHi: labels.otherAnimal.hi,
        labelEn: labels.otherAnimal.en,
        icon: <OtherIcon className="w-7 h-7 text-red-600" />,
      },
    ];

  const problemOptions: Array<{
    id: ProblemType;
    labelHi: string;
    labelEn: string;
    icon: React.ReactNode;
  }> = [
      {
        id: "calving",
        labelHi: labels.calving.hi,
        labelEn: labels.calving.en,
        icon: <CalvingIcon className="w-7 h-7 text-pink-600" />,
      },
      {
        id: "injury",
        labelHi: labels.injury.hi,
        labelEn: labels.injury.en,
        icon: <BandageIcon className="w-7 h-7 text-red-600" />,
      },
      {
        id: "fever",
        labelHi: labels.fever.hi,
        labelEn: labels.fever.en,
        icon: <ThermometerIcon className="w-7 h-7 text-orange-600" />,
      },
      {
        id: "bloat",
        labelHi: labels.bloat.hi,
        labelEn: labels.bloat.en,
        icon: <BloatIcon className="w-7 h-7 text-emerald-600" />,
      },
      {
        id: "not_eating",
        labelHi: labels.not_eating.hi,
        labelEn: labels.not_eating.en,
        icon: <NotEatingIcon className="w-7 h-7 text-amber-600" />,
      },
      {
        id: "milk_stopped",
        labelHi: labels.milk_stopped.hi,
        labelEn: labels.milk_stopped.en,
        icon: <MilkStoppedIcon className="w-7 h-7 text-blue-600" />,
      },
      {
        id: "other",
        labelHi: labels.otherProblem.hi,
        labelEn: labels.otherProblem.en,
        icon: <OtherIcon className="w-7 h-7 text-purple-600" />,
      },
    ];

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setStep("animal");
      setSelectedAnimal(null);
      setError(null);
      setIsDispatching(false);
    }
    setOpen(newOpen);
  };

  const handleSelectAnimal = (animalId: AnimalType) => {
    setSelectedAnimal(animalId);
    setError(null);
    setStep("problem");
  };

  const handleBackToAnimal = () => {
    setError(null);
    setStep("animal");
  };

  const handleSelectProblemAndDispatch = async (problemId: ProblemType) => {
    if (!selectedAnimal) {
      setStep("animal");
      return;
    }

    setIsDispatching(true);
    setError(null);

    try {
      const data = new FormData();
      data.append("farmerId", farmerId);
      data.append("kind", "SOS");
      data.append("serviceCode", "EMERGENCY");
      data.append("animalType", selectedAnimal);
      data.append("problem", problemId);
      data.append("conditionSummary", `${selectedAnimal} - ${problemId}`);
      data.append("latitude", latitude);
      data.append("longitude", longitude);
      data.append("locationSource", "GPS");

      // Expires in 30 minutes
      const expiresAt = new Date(Date.now() + 30 * 60000).toISOString();
      data.append("expiresAt", expiresAt);
      data.append("clientRequestId", crypto.randomUUID());
      data.append("idempotencyPayloadHash", "hash-" + Date.now());

      const result = await createRequestAction(data);
      if (result.ok) {
        setOpen(false);
        router.push(`/${locale}/requests/${result.data.requestId}`);
      } else {
        const errorKey = result.messageKey?.replace(/^errors\./, "") || result.code;
        setError(
          (dict.errors as any)[errorKey] ||
          (dict.errors as any)[result.messageKey] ||
          "Failed to dispatch emergency SOS. Please try again."
        );
        setIsDispatching(false);
      }
    } catch (err) {
      console.error("SOS dispatch error:", err);
      setError("An unexpected error occurred. Please try again.");
      setIsDispatching(false);
    }
  };

  const selectedAnimalObj = animalOptions.find((a) => a.id === selectedAnimal);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger !== undefined ? (
        trigger && <DialogTrigger render={trigger as any} />
      ) : (
        <DialogTrigger
          render={
            <Button
              size="lg"
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-2xl animate-pulse h-[56px] px-6 text-base font-bold rounded-full flex items-center gap-2 border-2 border-background"
            >
              <AlertTriangle className="h-5 w-5" />
              {dict.discovery.emergency}
            </Button>
          }
        />
      )}

      <DialogContent
        showCloseButton={false}
        className="fixed bottom-0 left-0 right-0 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full sm:max-w-md max-h-[90vh] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 bg-white overflow-y-auto shadow-2xl border-t sm:border outline-none"
      >
        {/* Header with Navigation and Dismiss */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2 min-w-0">
            {step === "problem" ? (
              <button
                type="button"
                onClick={handleBackToAnimal}
                disabled={isDispatching}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-700 shrink-0"
                aria-label={dict.sosQuick?.back || "Back to animal selection"}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <div className="w-10 h-10 rounded-full bg-red-100/70 flex items-center justify-center text-red-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <DialogTitle className="text-lg sm:text-xl font-bold text-gray-900 leading-tight truncate">
                {step === "animal"
                  ? dict.sosQuick?.animalSheetTitle || "पशु चुनें (Select Animal)"
                  : dict.sosQuick?.problemSheetTitle || "समस्या चुनें (Select Problem)"}
              </DialogTitle>
              <p className="text-xs text-gray-500 font-medium truncate mt-0.5">
                {step === "animal"
                  ? dict.sosQuick?.animalSheetSubtitle || "किस पशु को आपातकालीन देखभाल चाहिए?"
                  : selectedAnimalObj
                    ? `${selectedAnimalObj.labelHi} (${selectedAnimalObj.labelEn})`
                    : dict.sosQuick?.problemSheetSubtitle || "क्या आपातकालीन समस्या है?"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            disabled={isDispatching}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 transition-colors text-gray-400 hover:text-gray-600 shrink-0 ml-2"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error notification if dispatch fails */}
        {error && (
          <div className="mt-3 bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-sm flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading Overlay while dispatching */}
        {isDispatching && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
            <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
            <p className="text-base font-bold text-gray-900">
              {dict.sosQuick?.dispatching || "आपातकालीन SOS भेजा जा रहा है..."}
            </p>
            <p className="text-xs text-gray-500">
              {selectedAnimalObj?.labelHi} — {selectedAnimalObj?.labelEn}
            </p>
          </div>
        )}

        {/* STEP 1: Animal Sheet (5 big icon buttons) */}
        {!isDispatching && step === "animal" && (
          <div className="space-y-2.5 pt-3">
            {animalOptions.map((animal) => {
              const isSelected = selectedAnimal === animal.id;
              return (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => handleSelectAnimal(animal.id)}
                  className={`w-full min-h-[64px] p-3 rounded-2xl border-2 flex items-center gap-3.5 text-left transition-all active:scale-[0.98] ${isSelected
                      ? "border-red-600 bg-red-50/70 shadow-sm ring-1 ring-red-600"
                      : "border-gray-200 bg-white hover:border-red-300 hover:bg-gray-50/80 shadow-xs"
                    }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-100/90 flex items-center justify-center shrink-0">
                    {animal.icon}
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-lg font-bold text-gray-900 leading-tight">
                      {animal.labelHi}
                    </span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-0.5">
                      {animal.labelEn}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* STEP 2: Problem Sheet (7 big icon buttons) */}
        {!isDispatching && step === "problem" && (
          <div className="space-y-2 pt-3">
            {problemOptions.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => handleSelectProblemAndDispatch(prob.id)}
                className="w-full min-h-[58px] p-2.5 sm:p-3 rounded-2xl border-2 border-gray-200 bg-white hover:border-red-400 hover:bg-red-50/40 active:bg-red-100/60 active:scale-[0.98] flex items-center gap-3.5 text-left transition-all shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-gray-100/80 flex items-center justify-center shrink-0">
                  {prob.icon}
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                    {prob.labelHi}
                  </span>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-0.5">
                    {prob.labelEn}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
