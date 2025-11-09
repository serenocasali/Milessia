type OrderProgressBarProps = {
  status: string;
};

export default function OrderProgressBar({ status }: OrderProgressBarProps) {
  const steps = [
    { key: "confirmed", label: "Confirmed" },
    { key: "processing", label: "Processing" },
    { key: "shipped", label: "Shipped" },
    { key: "delivered", label: "Delivered" },
  ];

  const currentStepIndex = steps.findIndex(
    (step) => step.key.toLowerCase() === status.toLowerCase()
  );

  // Default to first step if status not found
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <div className="relative pt-2">
      {/* Progress Line */}
      <div className="absolute top-6 left-0 right-0 h-[1px] bg-[#E5E5E5]">
        <div
          className="h-full bg-black transition-all duration-500"
          style={{
            width: `${(activeIndex / (steps.length - 1)) * 100}%`,
          }}
        />
      </div>

      {/* Steps */}
      <div className="relative flex justify-between">
        {steps.map((step, idx) => {
          const isActive = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div key={step.key} className="flex flex-col items-center flex-1">
              <div
                className={`
                w-8 h-8 rounded-full border-2 flex items-center justify-center font-dmsans text-[11px] transition-all duration-300
                ${isActive
                    ? "bg-black border-black text-white"
                    : "bg-white border-[#E5E5E5] text-[#999]"
                  }
                ${isCurrent ? "ring-4 ring-black/20" : ""}
              `}
              >
                {isActive ? "✓" : idx + 1}
              </div>
              <span
                className={`
                font-dmsans text-[10px] mt-2 text-center
                ${isActive ? "text-black font-medium" : "text-[#999]"}
              `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

