'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const faqs = [
    {
      id: 'bestellung',
      title: 'Bestellung & Verfügbarkeit',
      questions: [
        {
          q: 'Kann ich meine Bestellung nachträglich ändern oder stornieren?',
          a: 'Kontaktiere uns umgehend unter info@milessia.ch. Solange die Bestellung noch nicht versendet wurde, können wir Änderungen vornehmen.'
        },
        {
          q: 'Welche Pflanzen/Grössen sind aktuell verfügbar (und wann kommt Nachschub)?',
          a: 'Die Verfügbarkeit wird auf jeder Produktseite angezeigt. Nachschub erfolgt wöchentlich. Abonniere unseren Newsletter für Updates.'
        },
        {
          q: 'Kann ich mehrere Artikel zu einer Lieferung bündeln?',
          a: 'Ja, alle Artikel einer Bestellung werden zusammen versendet. Bei separaten Bestellungen kontaktiere uns für eine Zusammenlegung.'
        },
        {
          q: 'Gibt es Mindestbestellwert / Mengenrabatte (z. B. Sets)?',
          a: 'Kein Mindestbestellwert. Ab 5 Pflanzen gewähren wir 10% Rabatt. Kontaktiere uns für individuelle Set-Angebote.'
        }
      ]
    },
    {
      id: 'versand',
      title: 'Versand & Lieferung',
      questions: [
        {
          q: 'Wie werden lebende Pflanzen sicher verpackt (Winter/Sommer, Kälteschutz)?',
          a: 'Wir verwenden spezielle Pflanzenkartons mit Kälteschutz im Winter und Belüftung im Sommer. Jede Pflanze wird sorgfältig fixiert.'
        },
        {
          q: 'Wie lange dauert die Lieferung und an welchen Tagen wird versendet?',
          a: 'Lieferzeit: 2-4 Werktage. Versand Montag bis Mittwoch, damit Pflanzen nicht übers Wochenende unterwegs sind.'
        },
        {
          q: 'Was kostet der Versand (Schweiz / ggf. Liechtenstein) und ab wann gratis?',
          a: 'Kostenloser Versand in der Schweiz und Liechtenstein ab CHF 50. Darunter CHF 9.90.'
        },
        {
          q: 'Was passiert, wenn ich bei der Zustellung nicht zuhause bin?',
          a: 'Die Post hinterlässt eine Abholkarte. Pflanzen können 7 Tage bei der Post abgeholt werden. Bitte zeitnah abholen!'
        }
      ]
    },
    {
      id: 'garantie',
      title: 'Garantie, Schäden & Reklamation',
      questions: [
        {
          q: 'Was, wenn meine Pflanze beschädigt ankommt?',
          a: 'Fotografiere den Schaden sofort und kontaktiere uns innerhalb 24 Stunden. Wir senden kostenlosen Ersatz oder erstatten den Betrag.'
        },
        {
          q: 'Welche Garantie gilt für Pflanzen (Versand-/Ankunftsgarantie, Fristen)?',
          a: '30-Tage Ankunftsgarantie. Die Pflanze muss bei Ankunft gesund sein. Danach gilt normale Gewährleistung bei Mängeln.'
        },
        {
          q: 'Wie läuft eine Reklamation ab (Fotos, Ablauf, Ersatz/Rückerstattung)?',
          a: 'Email an info@milessia.ch mit Fotos und Bestellnummer. Wir prüfen innerhalb 24h und senden Ersatz oder erstatten.'
        },
        {
          q: 'Was ist von der Garantie ausgeschlossen (z. B. nach Umtopfen/Fehlpflege)?',
          a: 'Schäden durch falsche Pflege, Umtopfen, Schädlinge nach Erhalt oder Standortwechsel sind ausgeschlossen.'
        }
      ]
    },
    {
      id: 'rueckgabe',
      title: 'Rückgabe & Erstattung',
      questions: [
        {
          q: 'Kann ich Pflanzen zurückgeben – und unter welchen Bedingungen?',
          a: 'Lebende Pflanzen können nur bei Mängeln/Schäden zurückgegeben werden. Töpfe und Zubehör: 30 Tage Rückgaberecht.'
        },
        {
          q: 'Kann ich Töpfe/Zubehör zurückgeben (unbenutzt/Originalverpackung)?',
          a: 'Ja, 30 Tage Rückgaberecht für unbenutzte Töpfe und Zubehör in Originalverpackung.'
        },
        {
          q: 'Wie lange dauert die Rückerstattung und über welchen Zahlungsweg?',
          a: 'Rückerstattung innerhalb 5-7 Werktagen nach Wareneingang, auf die ursprüngliche Zahlungsmethode.'
        },
        {
          q: 'Wer trägt die Rücksendekosten?',
          a: 'Bei Mängeln übernehmen wir die Kosten. Bei freiwilligen Rücksendungen trägt der Kunde die Kosten.'
        }
      ]
    },
    {
      id: 'toepfe',
      title: 'Töpfe, Übertöpfe & Zubehör',
      questions: [
        {
          q: 'Übertopf vs. Innentopf: Was brauche ich wirklich (Drainage/Staunässe)?',
          a: 'Innentopf mit Drainageloch ist essentiell. Übertopf ist dekorativ und fängt Wasser auf. Nie direkt in Übertopf ohne Drainage pflanzen!'
        },
        {
          q: 'Welche Topfgrösse passt zu welcher Pflanze (Ø, Höhe, „2–3 cm größer" etc.)?',
          a: 'Faustregel: 2-3cm größer im Durchmesser als aktueller Topf. Details findest du auf jeder Produktseite.'
        },
        {
          q: 'Kann ich direkt in einen Übertopf pflanzen (und wie vermeide ich Staunässe)?',
          a: 'Nur mit Drainageschicht (Blähton) und wenn du sehr vorsichtig gießt. Empfohlen: Innentopf verwenden.'
        },
        {
          q: 'Welche Materialien sind wofür geeignet (Keramik, Kunststoff, Terrakotta)?',
          a: 'Terrakotta: Atmungsaktiv, gut für Sukkulenten. Keramik: Dekorativ, wasserdicht. Kunststoff: Leicht, pflegeleicht.'
        }
      ]
    },
    {
      id: 'pflege',
      title: 'Substrat, Umtopfen & Pflege',
      questions: [
        {
          q: 'Wie oft muss ich giessen (und wie erkenne ich „zu viel/zu wenig")?',
          a: 'Fingertest: Oberste 2-3cm sollten trocken sein. Zu viel: Gelbe Blätter, matschige Erde. Zu wenig: Hängende Blätter, trockene Erde.'
        },
        {
          q: 'Wann und wie sollte ich umtopfen (Zeitpunkt, Schritt-für-Schritt)?',
          a: 'Umtopfen im Frühjahr, wenn Wurzeln aus dem Topf wachsen. Schritt-für-Schritt Anleitung liegt jeder Pflanze bei.'
        },
        {
          q: 'Welches Substrat empfehlt ihr (und brauche ich Drainage/Blähton)?',
          a: 'Hochwertige Pflanzenerde mit Drainage. Blähton am Topfboden verhindert Staunässe. Spezialerde auf Produktseiten empfohlen.'
        },
        {
          q: 'Hilfe bei Problemen: gelbe Blätter, Schädlinge, Trauermücken, Pilz?',
          a: 'Gelbe Blätter: Meist zu viel Wasser. Trauermücken: Erde trocknen lassen. Schädlinge: Kontaktiere uns für spezifische Hilfe!'
        }
      ]
    },
    {
      id: 'zahlung',
      title: 'Zahlung, Rechnung & Gutscheine',
      questions: [
        {
          q: 'Welche Zahlungsmethoden gibt es (TWINT/Karte/Rechnung etc.)?',
          a: 'Kreditkarte, TWINT, PayPal und Rechnung (bei Bestandskunden). Alle Zahlungen sind sicher verschlüsselt.'
        },
        {
          q: 'Erhalte ich eine Rechnung / Beleg (für Privat & Firma)?',
          a: 'Ja, die Rechnung wird per Email versendet und liegt der Lieferung bei. Firmenrechnungen auf Anfrage.'
        },
        {
          q: 'Wie löse ich einen Gutschein-/Rabattcode ein?',
          a: 'Im Warenkorb gibt es ein Feld für Gutscheincodes. Code eingeben und "Anwenden" klicken.'
        },
        {
          q: 'Ist Ratenzahlung möglich (falls angeboten)?',
          a: 'Aktuell nicht verfügbar. Bei Interesse kontaktiere uns für individuelle Lösungen ab CHF 500.'
        }
      ]
    },
    {
      id: 'nachhaltigkeit',
      title: 'Nachhaltigkeit & Herkunft',
      questions: [
        {
          q: 'Woher kommen eure Pflanzen (Herkunft/Produktion/Qualität)?',
          a: 'Direkt von ausgewählten Schweizer und europäischen Gärtnereien. Jede Pflanze wird vor Versand geprüft.'
        },
        {
          q: 'Wie nachhaltig ist der Versand (Verpackung, CO₂, Retouren)?',
          a: 'Recycelbare Kartons, minimales Plastik, CO₂-neutraler Versand mit der Post. Retouren werden wiederverwendet oder gespendet.'
        },
        {
          q: 'Wie werden Pflanzen bei Milessia „massentauglich günstig" gehalten (Qualität trotzdem)?',
          a: 'Direktimport ohne Zwischenhändler, effiziente Logistik und faire Preise durch Volumen. Qualität wird nie kompromittiert.'
        },
        {
          q: 'Was macht ihr mit Restbeständen/Retouren (Spenden/Upcycling)?',
          a: 'Gesunde Retouren werden aufgepäppelt und im Sale angeboten. Nicht verkaufbare Pflanzen spenden wir an lokale Institutionen.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60 transition-opacity">Home</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Contact</span>
        </nav>
      </div>

      {/* Page Title */}
      <div className="bg-white text-center py-16 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          HÄUFIG GESTELLTE FRAGEN
        </h1>
      </div>

      {/* FAQ Section - ZUERST */}
      <div className="max-w-4xl mx-auto px-6 py-16 border-b border-black">
        <div className="space-y-4">
          {faqs.map((category) => (
            <div key={category.id} className="border border-black">
              
              {/* Category Header */}
              <button
                onClick={() => toggleFaq(category.id)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-base font-bold uppercase tracking-wider text-black">
                  {category.title}
                </span>
                <svg 
                  className={`w-5 h-5 transition-transform flex-shrink-0 ${
                    openFaq === category.id ? 'rotate-180' : ''
                  }`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Questions & Answers */}
              {openFaq === category.id && (
                <div className="border-t border-black p-6 bg-gray-50">
                  <div className="space-y-6">
                    {category.questions.map((item, idx) => (
                      <div key={idx} className="pb-6 border-b border-gray-300 last:border-b-0 last:pb-0">
                        <h4 className="text-sm font-bold mb-3 text-black">
                          {item.q}
                        </h4>
                        <p className="text-sm text-black leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Kontakt Section - DANACH */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold uppercase tracking-[0.2em] text-center mb-12 text-black">
          KONTAKT
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wide mb-6 text-black">
              MILESSIA STUDIO BASEL
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-black">
                  ADRESSE
                </h4>
                <p className="text-sm text-black">
                  Hauptstrasse 123<br />
                  4051 Basel<br />
                  Schweiz
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-black">
                  ÖFFNUNGSZEITEN
                </h4>
                <p className="text-sm text-black">
                  Montag - Freitag: 10:00 - 19:00<br />
                  Samstag: 10:00 - 17:00<br />
                  Sonntag: Geschlossen
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-black">
                  KONTAKT
                </h4>
                <p className="text-sm text-black">
                  <a href="mailto:info@milessia.ch" className="underline hover:opacity-60 transition-opacity">
                    info@milessia.ch
                  </a><br />
                  <a href="tel:+41612345678" className="hover:opacity-60 transition-opacity">
                    +41 61 234 56 78
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wide mb-6 text-black">
              SCHREIB UNS
            </h3>
            
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Name *"
                  required
                  className="w-full border border-black p-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  placeholder="E-Mail *"
                  required
                  className="w-full border border-black p-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <textarea
                  placeholder="Nachricht *"
                  required
                  rows={6}
                  className="w-full border border-black p-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
              >
                SENDEN
              </button>
            </form>
          </div>
        </div>

        {/* Still have questions */}
        <div className="text-center mt-12 pt-12 border-t border-black">
          <p className="text-sm text-black mb-4">
            Deine Frage wurde nicht beantwortet?
          </p>
          <a 
            href="mailto:info@milessia.ch"
            className="inline-block bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
          >
            KONTAKTIERE UNS
          </a>
        </div>
      </div>
    </div>
  );
}
