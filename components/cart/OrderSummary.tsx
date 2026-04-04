type OrderSummaryProps = {
  subtotal: number;
};

export default function OrderSummary({ subtotal }: OrderSummaryProps) {
  const shipping: number = 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <div className="order-summary border-t border-[#E5E5E5] pt-6 mb-8">
      <div className="space-y-3">
        <div className="flex justify-between font-dmsans text-[13px] text-[#666]">
          <span>SHIPPING COST</span>
          <span>{shipping === 0 ? "0,00 CHF" : `${shipping.toFixed(2)} CHF`}</span>
        </div>
        
        <div className="flex justify-between font-dmsans text-lg font-medium border-t border-[#E5E5E5] pt-3 text-black">
          <span>ESTIMATED TOTAL</span>
          <span>{total.toFixed(2)} CHF</span>
        </div>
      </div>
    </div>
  );
}

