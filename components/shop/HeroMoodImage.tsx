export default function HeroMoodImage() {
  // Placeholder gradient for now - replace with actual image path
  const moodImage = "linear-gradient(180deg, #2A2A2A 0%, #1A1A1A 100%)";

  return (
    <div className="relative w-full h-[40vh] md:h-[50vh] lg:h-[60vh] overflow-hidden">
      <div
        className="w-full h-full"
        style={{
          backgroundImage: moodImage,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* You can add an actual image here: */}
      {/* <img
        src="/images/mood/studio-hero.jpg"
        alt="Milessia Studio"
        className="w-full h-full object-cover"
      /> */}
    </div>
  );
}

