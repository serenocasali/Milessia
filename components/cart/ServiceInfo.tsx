export default function ServiceInfo() {
  return (
    <div className="service-info border-t border-[#E5E5E5] pt-8 mb-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0">
          <div
            className="w-[120px] h-[80px] bg-gradient-to-br from-gray-200 to-gray-300 border border-[#E5E5E5]"
            style={{
              backgroundImage: "linear-gradient(135deg, #E5E5E5 0%, #D4D4D4 100%)",
            }}
          />
        </div>
        
        <div>
          <h3 className="font-dmsans text-lg uppercase tracking-[0.05em] font-medium mb-3 text-black">
            Our Signature Packaging
          </h3>
          <p className="font-dmsans text-[13px] leading-relaxed text-[#666]">
            Your purchase will arrive in our signature packaging. By selecting
            the gift option at checkout, a ribbon and a personalized message
            will be added.
          </p>
        </div>
      </div>
    </div>
  );
}

