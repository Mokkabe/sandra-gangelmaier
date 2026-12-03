import { Fragment, useState } from 'react'

const projekte = [
  {
    titel: 'BeatWaste',
    text: 'Browser-Strategiespiel mit Hexfeld-Karte. Der Quellcode ist derzeit nicht öffentlich.',
    punkte: [
      'Fullstack mit ASP.NET Core und React',
      'Hexfeld-Karte im Browser',
      '59 Issues und 57 Pull Requests, jede Funktion mit eigenem Branch',
    ],
    tags: ['C#', 'ASP.NET Core', 'React'],
    link: null,
  },
  {
    titel: 'Einkaufs-App',
    text: 'Android-App für Einkaufslisten.',
    punkte: ['Listen pro Geschäft', 'Aktionen mit Zeitraum', 'Läuft auf Android (Capacitor)'],
    tags: ['React', 'Capacitor'],
    link: 'https://github.com/Mokkabe/einkaufs-app',
  },
  {
    titel: 'Tierarztpraxis-Software',
    text: 'Terminlogik für eine Tierarztpraxis, in Entwicklung.',
    punkte: ['Timeslots für Termine', 'Abgesichert mit xUnit-Tests'],
    tags: ['C#', 'xUnit'],
    link: null,
  },
]

const skills = [
  'C#', 'ASP.NET Core', 'SQL Server', 'xUnit',
  'React', 'Vite', 'Tailwind CSS', 'Git & GitHub',
]

const faqs = [
  {
    frage: 'Was ist diese Seite?',
    antwort: 'Eine Übersicht über meine Ausbildung, meine Projekte und die Techniken, mit denen ich arbeite.',
  },
  {
    frage: 'Welche Technologien nutzt du?',
    antwort: 'Hauptsächlich C# mit ASP.NET Core und SQL Server im Backend, React mit Vite und Tailwind CSS im Frontend.',
  },
  {
    frage: 'Ist der Quellcode der Projekte öffentlich?',
    antwort: 'Der Code von BeatWaste ist derzeit nicht öffentlich. Die Einkaufs-App findest du auf GitHub.',
  },
  {
    frage: 'Suchst du eine Stelle?',
    antwort: 'Ja, ich suche aktuell eine Stelle als Applikationsentwicklerin. Am besten erreichst du mich per E-Mail.',
  },
  {
    frage: 'Wie kann ich dich erreichen?',
    antwort: 'Per E-Mail an sandragangelmaier15@gmail.com. Die Adresse steht auch im Kontaktbereich.',
  },
]

const GITHUB_REPO = 'https://github.com/Mokkabe/sandra-gangelmaier'
const FEEDBACK_MAIL = 'mailto:sandragangelmaier15@gmail.com?subject=Feedback%20zu%20deinem%20Portfolio'

// Sechseckraster wie im Bild, mit einigen hervorgehobenen Feldern
function HexArt({ className = 'w-full max-w-sm justify-self-end' }) {
  const r = 26
  const w = Math.sqrt(3) * r
  const h = 1.5 * r
  const gefuellt = new Set(['3,4', '4,3', '5,5', '6,4', '7,6'])
  const hervorgehoben = new Set(['4,4', '5,4', '4,5'])
  const polygone = []

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 7; col++) {
      const cx = 40 + col * w + (row % 2 ? w / 2 : 0)
      const cy = 40 + row * h
      const punkte = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 30)
        return `${(cx + (r - 1.5) * Math.cos(a)).toFixed(1)},${(cy + (r - 1.5) * Math.sin(a)).toFixed(1)}`
      }).join(' ')
      const key = `${row},${col}`
      const istGefuellt = gefuellt.has(key)
      const istHervor = hervorgehoben.has(key)
      polygone.push(
        <polygon
          key={key}
          points={punkte}
          fill={istGefuellt ? '#4fc3bd' : 'none'}
          stroke="#4fc3bd"
          strokeWidth="1.4"
          opacity={istGefuellt ? 0.9 : istHervor ? 0.75 : 0.35}
        />
      )
    }
  }

  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Sechseckraster" className={className}>
      {polygone}
    </svg>
  )
}

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="border-t border-[#26363f] py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[#9bb0bc]">{label}</p>
      <h2 className="mt-2 mb-10 text-3xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

function Aufklappbox({ id, titel, children }) {
  return (
    <details id={id} className="rounded-lg border border-[#26363f] bg-[#15222b] p-4">
      <summary className="cursor-pointer font-semibold">{titel}</summary>
      <div className="mt-3 space-y-3 text-[#9bb0bc]">{children}</div>
    </details>
  )
}

function Angabe({ label, children }) {
  return (
    <p>
      <span className="text-[#e6eef2]">{label}</span> {children}
    </p>
  )
}

export default function App() {
  const [galerieOffen, setGalerieOffen] = useState(false)

  // Galerie-Karte: wird direkt nach BeatWaste in das Projektraster eingefügt
  const galerieKarte = (
    <article className="relative overflow-hidden rounded-xl border border-[#26363f] bg-[#15222b] p-6">
      <HexArt className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-widest text-[#9bb0bc]">Einblicke · BeatWaste</p>
        <h3 className="mt-2 text-xl font-bold">Spiel-Galerie</h3>
        <p className="mt-3 text-[#9bb0bc]">Zwei Ausschnitte aus dem Spiel: Gebäude-Menü und Weltkarte.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <img
            src="/images/gebaeude-kaserne.jpg"
            alt="Spielansicht: Gebäude-Menü mit Kaserne"
            loading="lazy"
            className="aspect-[3/2] w-full rounded border border-[#26363f] object-cover"
          />
          <img
            src="/images/karte-zombie-zone.jpg"
            alt="Spielansicht: Karte mit Zombie-Zone und Legende"
            loading="lazy"
            className="aspect-[3/2] w-full rounded border border-[#26363f] object-cover"
          />
        </div>
        <button
          type="button"
          onClick={() => setGalerieOffen(true)}
          className="mt-5 rounded-lg bg-[#4fc3bd] px-5 py-3 font-semibold text-[#06201f]"
        >
          Galerie öffnen
        </button>
      </div>
    </article>
  )

  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Start */}
      <header className="grid items-center gap-8 py-24 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#9bb0bc]">
            Portfolio · Fischamend, Niederösterreich
          </p>
          <h1 className="mt-4 text-5xl font-extrabold tracking-tight md:text-6xl">
            Sandra Gangelmaier
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#9bb0bc]">
            Ich bin Applikationsentwicklerin und arbeite besonders gern mit C# und ASP.NET Core. Am liebsten baue ich Backends und Datenbanken und verbinde sie mit React-Oberflächen, die sich angenehm bedienen lassen. Ich begleite Projekte gern von der ersten Idee bis zum fertigen Ergebnis.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projekte" className="rounded-lg bg-[#4fc3bd] px-5 py-3 font-semibold text-[#06201f]">
              Projekte ansehen
            </a>
            <a href="#kontakt" className="rounded-lg border border-[#26363f] px-5 py-3">
              Kontakt
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer"
              className="text-[#4fc3bd] hover:underline">
              ★ Diese Seite auf GitHub mit Stern markieren
            </a>
            <a href={FEEDBACK_MAIL} className="text-[#4fc3bd] hover:underline">
              Feedback per E-Mail
            </a>
          </div>
        </div>
        <HexArt />
      </header>

      {/* Über mich */}
      <Section id="ueber-mich" label="Über mich" title="Mein Weg">
        <p className="max-w-2xl text-[#9bb0bc]">
          Nach meiner Umschulung zur Applikationsentwicklerin habe ich meinen Lehrabschluss gemacht. Davor habe ich unter anderem als Vorarbeiterin und Glaserin gearbeitet, und diese Erfahrung hilft mir heute im Team. Auf dieser Seite zeige ich dir, woran ich bisher gearbeitet habe. Gerade suche ich eine Stelle als Entwicklerin, auf der ich weiter lernen und mich einbringen kann.
        </p>
      </Section>

      {/* Projekte */}
      <Section id="projekte" label="Ausgewählte Arbeiten" title="Projekte">
        <div className="grid gap-6 md:grid-cols-2">
          {projekte.map((p, i) => (
            <Fragment key={p.titel}>
              <article className="relative overflow-hidden rounded-xl border border-[#26363f] bg-[#15222b] p-6">
                <HexArt className="pointer-events-none absolute inset-0 h-full w-full opacity-20" />
                <div className="relative">
                  <h3 className="text-xl font-bold">{p.titel}</h3>
                  <p className="mt-3 text-[#9bb0bc]">{p.text}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[#9bb0bc]">
                    {p.punkte.map((punkt) => (
                      <li key={punkt}>{punkt}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-[#26363f] px-3 py-1 font-mono text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer"
                      className="mt-5 inline-block text-[#4fc3bd] hover:underline">
                      Zum Projekt →
                    </a>
                  )}
                </div>
              </article>
              {i === 0 && galerieKarte}
            </Fragment>
          ))}
        </div>

        {galerieOffen && (
          <div
            onClick={() => setGalerieOffen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-full w-full max-w-5xl overflow-y-auto rounded-xl border border-[#26363f] bg-[#15222b] p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold">Spiel-Galerie</h3>
                <button
                  type="button"
                  onClick={() => setGalerieOffen(false)}
                  className="rounded-lg border border-[#4fc3bd] px-4 py-2 text-[#4fc3bd]"
                >
                  Schließen
                </button>
              </div>
              <figure className="mb-8">
                <img
                  src="/images/gebaeude-kaserne.jpg"
                  alt="Spielansicht: Gebäude-Menü mit Kaserne"
                  className="w-full rounded border border-[#26363f]"
                />
                <figcaption className="mt-2 text-sm text-[#9bb0bc]">
                  Gebäude-Menü mit Kaserne, hier werden Truppen trainiert.
                </figcaption>
              </figure>
              <figure>
                <img
                  src="/images/karte-zombie-zone.jpg"
                  alt="Spielansicht: Karte mit Zombie-Zone und Legende"
                  className="w-full rounded border border-[#26363f]"
                />
                <figcaption className="mt-2 text-sm text-[#9bb0bc]">
                  Weltkarte mit Zombie-Zone, Ruinen und feindlichen Basen.
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </Section>

      {/* Fähigkeiten */}
      <Section id="faehigkeiten" label="Was ich einsetze" title="Fähigkeiten">
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="rounded-lg bg-[#12302f] px-4 py-2 font-mono text-sm">
              {s}
            </span>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" label="Häufige Fragen" title="FAQ">
        <div className="max-w-2xl space-y-3">
          {faqs.map((f) => (
            <Aufklappbox key={f.frage} titel={f.frage}>
              <p>{f.antwort}</p>
            </Aufklappbox>
          ))}
        </div>
      </Section>

      {/* Kontakt */}
      <Section id="kontakt" label="Kontakt" title="Lass uns sprechen">
        <div className="flex flex-col gap-3 text-lg">
          <a href="mailto:sandragangelmaier15@gmail.com" className="flex items-center gap-3 text-[#4fc3bd] hover:underline">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            sandragangelmaier15@gmail.com
          </a>
          <a href="https://github.com/Mokkabe" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#4fc3bd] hover:underline">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            GitHub: Mokkabe
          </a>
          <a href={FEEDBACK_MAIL} className="flex items-center gap-3 text-[#4fc3bd] hover:underline">
            Feedback zur Seite schicken
          </a>
        </div>
      </Section>

      {/* Rechtliches */}
      <Section id="rechtliches" label="Rechtliches" title="Impressum und Datenschutz">
        <div className="max-w-2xl space-y-3">
          <Aufklappbox id="impressum" titel="Impressum">
            <Angabe label="Inhaberin und Verantwortliche:">Sandra Gangelmaier</Angabe>
            <Angabe label="Tätigkeit:">Applikations- und Webentwicklung</Angabe>
            <Angabe label="Anschrift:">Heimstättesiedlung 5/2/63, 2401 Fischamend</Angabe>
            <Angabe label="E-Mail:">sandragangelmaier15@gmail.com</Angabe>
            <Angabe label="Anwendbare Vorschriften:">E-Commerce-Gesetz (ECG) § 5, abrufbar unter ris.bka.gv.at</Angabe>
          </Aufklappbox>

          <Aufklappbox id="datenschutz" titel="Datenschutzerklärung">
            <p>
              <span className="text-[#e6eef2]">Verantwortliche:</span> Sandra Gangelmaier,
              erreichbar unter sandragangelmaier15@gmail.com.
            </p>
            <p>
              <span className="text-[#e6eef2]">Hosting:</span> Diese Website wird bei Vercel
              gehostet. Beim Aufruf werden technisch notwendige Daten wie deine IP-Adresse
              verarbeitet.
            </p>
            <p>
              <span className="text-[#e6eef2]">Schriften:</span> Die Schriften werden von
              Google Fonts geladen. Dabei wird deine IP-Adresse an Google übertragen.
            </p>
            <p>
              <span className="text-[#e6eef2]">Kontakt:</span> Wenn du mir schreibst, verwende
              ich deine Angaben nur zur Bearbeitung deiner Anfrage.
            </p>
            <p>
              <span className="text-[#e6eef2]">Deine Rechte:</span> Du kannst Auskunft,
              Berichtigung, Löschung oder die Einschränkung der Verarbeitung verlangen. Außerdem
              kannst du dich bei der österreichischen Datenschutzbehörde beschweren (dsb.gv.at).
            </p>
          </Aufklappbox>
        </div>
      </Section>

      <footer className="flex flex-wrap gap-6 border-t border-[#26363f] py-8 text-sm text-[#9bb0bc]">
        <span>© 2026 Sandra Gangelmaier</span>
        <a href="#impressum" className="hover:underline">Impressum</a>
        <a href="#datenschutz" className="hover:underline">Datenschutz</a>
        <a href="#faq" className="hover:underline">FAQ</a>
      </footer>
    </div>
  )
}