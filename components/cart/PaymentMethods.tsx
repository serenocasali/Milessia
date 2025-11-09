export default function PaymentMethods() {
  const methods = [
    "VISA",
    "MC",
    "AMEX",
    "PayPal",
    "Klarna",
  ];

  return (
    <div className="payment-methods border-t border-[#E5E5E5] pt-6 mb-8">
      <div className="flex flex-wrap gap-3">
        {methods.map((method) => (
          <div
            key={method}
            className="w-12 h-8 bg-black rounded flex items-center justify-center"
          >
            <span className="font-dmsans text-[9px] text-white uppercase tracking-[0.05em]">
              {method}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

