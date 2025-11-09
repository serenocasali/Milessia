export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-20 py-10 lg:py-16 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-12">
        <div className="bg-[#f3f3f3] h-[85vh]" />
        <div>
          <div className="h-8 w-2/3 bg-[#f3f3f3] mb-4" />
          <div className="h-4 w-40 bg-[#f3f3f3] mb-6" />
          <div className="h-20 w-full bg-[#f3f3f3] mb-8" />
          <div className="h-12 w-full bg-[#f3f3f3]" />
        </div>
      </div>
    </div>
  );
}





