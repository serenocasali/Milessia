export default function ServiceFeatures() {
  const features = [
    "Complimentary 2-4 days shipping",
    "30 days free return",
    "30 days free online exchange",
    "Milessia signature packaging",
  ];

  return (
    <div className="service-features border-t border-[#E5E5E5] pt-6 mb-8">
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center font-dmsans text-[13px] text-[#666]">
            <span className="w-1.5 h-1.5 bg-black rounded-full mr-3 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

