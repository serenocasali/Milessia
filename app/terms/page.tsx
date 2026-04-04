import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Terms</span>
        </nav>
      </div>

      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          ALLGEMEINE GESCHÄFTSBEDINGUNGEN
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose max-w-none space-y-8">
          
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              1. GELTUNGSBEREICH
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Diese Allgemeinen Geschäftsbedingungen gelten für alle Bestellungen 
              über unseren Online-Shop milessia.ch.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              2. VERTRAGSSCHLUSS
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Der Vertrag kommt mit der Bestätigung Ihrer Bestellung durch uns zustande.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              3. VERSAND & LIEFERUNG
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Kostenloser Versand innerhalb der Schweiz. Lieferzeit 2-4 Werktage.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              4. RÜCKGABERECHT
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              30 Tage Rückgaberecht. Kostenlose Rücksendung.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-wide mb-4">
              5. GEWÄHRLEISTUNG
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Alle Pflanzen werden mit Pflegeanleitung geliefert. 
              Wachstumsgarantie für 30 Tage.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
