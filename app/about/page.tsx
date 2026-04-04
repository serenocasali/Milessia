import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">About</span>
        </nav>
      </div>

      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          ÜBER MILESSIA
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed mb-8">
            Milessia ist dein Premium-Destination für außergewöhnliche Pflanzen 
            und exklusive Töpfe. Wir verbinden Natur mit Design.
          </p>
          
          <h2 className="text-2xl font-bold uppercase tracking-wide mt-12 mb-6">
            UNSERE PHILOSOPHIE
          </h2>
          <p className="text-base leading-relaxed mb-8">
            Jede Pflanze wird sorgfältig ausgewählt und gepflegt. Wir glauben an 
            nachhaltige Qualität und zeitloses Design.
          </p>

          <h2 className="text-2xl font-bold uppercase tracking-wide mt-12 mb-6">
            UNSER STUDIO
          </h2>
          <p className="text-base leading-relaxed mb-8">
            Besuche uns in Basel und erlebe unsere Kollektion persönlich. 
            Hauptstrasse 123, 4051 Basel, Schweiz.
          </p>
        </div>
      </div>
    </div>
  );
}
