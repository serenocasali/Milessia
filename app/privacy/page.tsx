import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Privacy</span>
        </nav>
      </div>

      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          DATENSCHUTZERKLÄRUNG
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose max-w-none space-y-8">
          
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              1. DATENSCHUTZ AUF EINEN BLICK
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              2. DATENERFASSUNG
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Wir erfassen nur die Daten, die für die Abwicklung Ihrer 
              Bestellung notwendig sind.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              3. COOKIES
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Unsere Website verwendet Cookies zur Verbesserung der Nutzererfahrung.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              4. IHRE RECHTE
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung und Löschung 
              Ihrer Daten.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              5. KONTAKT
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Bei Fragen zum Datenschutz kontaktieren Sie uns unter:{' '}
              <a href="mailto:privacy@milessia.ch" className="underline hover:opacity-60 transition-opacity">
                privacy@milessia.ch
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
