import type { FaqItem } from './types'

/** Shared FAQ store: rendered by the FAQ block, emitted as FAQPage schema, and the source for the future concierge. */
export const FAQ: FaqItem[] = [
  {
    id: 'faq-employer',
    q: { en: 'Who is the employer, BackSkill or us?', de: 'Wer ist Arbeitgeber, BackSkill oder wir?', sv: 'Vem är arbetsgivare, BackSkill eller vi?' },
    a: {
      en: 'With direct hire, you are. The person signs your contract from day one, and we run recruitment, verification, recognition, visa and onboarding. With Bridge, our EU entity employs the worker during a time-boxed secondment, and you can convert them to your own contract afterwards.',
      de: 'Bei der Direktanstellung sind Sie es. Die Fachkraft unterschreibt vom ersten Tag an Ihren Arbeitsvertrag, und wir übernehmen Rekrutierung, Prüfung, Anerkennung, Visum und Onboarding. Bei Bridge beschäftigt unsere EU-Gesellschaft die Fachkraft während einer befristeten Entsendung. Danach können Sie sie in Ihren eigenen Vertrag übernehmen.',
      sv: 'Vid direktanställning är det ni. Personen skriver på ert anställningsavtal från första dagen, och vi sköter rekrytering, verifiering, legitimation, tillstånd och introduktion. Med Bridge anställs personen av vårt EU-bolag under en tidsbegränsad utstationering, och ni kan sedan anställa personen direkt.',
    },
  },
  {
    id: 'faq-shortlist',
    q: { en: 'Why three dossiers, and what if we need ten people?', de: 'Warum drei Dossiers, und was, wenn wir zehn Personen brauchen?', sv: 'Varför tre profiler, och om vi behöver tio personer?' },
    a: {
      en: 'Three is per position. We source and screen many candidates for each opening, run the four BackSkill Verified checks, and send you only the three strongest, so the narrowing happens on our side, not in your inbox. You interview them and hire one. For larger cohorts we agree the shortlist size with you and run interview days, so you never sort through unvetted CVs.',
      de: 'Drei gilt pro Stelle. Wir suchen und sichten viele Bewerbungen je Stelle, führen die vier BackSkill-Verified-Prüfungen durch und schicken Ihnen nur die drei stärksten – die Auswahl passiert bei uns, nicht in Ihrem Postfach. Sie führen die Gespräche und stellen eine Person ein. Für größere Gruppen vereinbaren wir die Zahl der Dossiers mit Ihnen und organisieren Interviewtage.',
      sv: 'Tre gäller per tjänst. Vi söker och gallrar många kandidater för varje tjänst, gör de fyra BackSkill Verified-kontrollerna och skickar bara de tre starkaste, så urvalet sker hos oss, inte i er inkorg. Ni intervjuar och anställer en. För större grupper kommer vi överens om antalet profiler och ordnar intervjudagar.',
    },
  },
  {
    id: 'faq-time',
    q: { en: 'How long does it take from brief to first shift?', de: 'Wie lange dauert es vom Auftrag bis zum ersten Arbeitstag?', sv: 'Hur lång tid tar det från behov till första passet?' },
    a: {
      en: 'It depends on role and market. EU candidates via Bridge can start within {{ttf_bridge}}. Third-country hires in regulated roles such as nursing typically take {{ttf_nurse}}, because recognition and visa run in sequence. You see the plan for your market before you sign.',
      de: 'Das hängt von Beruf und Land ab. EU-Fachkräfte über Bridge können innerhalb von {{ttf_bridge}} starten. Bei Fachkräften aus Drittstaaten in reglementierten Berufen wie der Pflege dauert es meist {{ttf_nurse}}, weil Anerkennung und Visum nacheinander laufen. Sie sehen den Zeitplan für Ihren Markt, bevor Sie unterschreiben.',
      sv: 'Det beror på yrke och marknad. EU-kandidater via Bridge kan börja inom {{ttf_bridge}}. För reglerade yrken som sjuksköterska från länder utanför EU tar det oftast {{ttf_nurse}}, eftersom legitimation och tillstånd sker i tur och ordning. Du ser tidsplanen innan du skriver på.',
    },
  },
  {
    id: 'faq-cost',
    q: { en: 'What does a hire cost?', de: 'Was kostet eine Vermittlung?', sv: 'Vad kostar en rekrytering?' },
    a: {
      en: 'Direct hire is billed as {{fee_from}}, depending on role group and market. You pay in instalments tied to milestones, not up front, and the pricing page lists what is included.',
      de: 'Die Direktanstellung wird mit {{fee_from}} abgerechnet, je nach Berufsgruppe und Markt. Sie zahlen in Raten nach Meilensteinen, nicht im Voraus. Auf der Kostenseite steht, was enthalten ist.',
      sv: 'Direktrekrytering debiteras med {{fee_from}}, beroende på yrkesgrupp och marknad. Ni betalar i delar kopplade till milstolpar, inte i förskott. Prissidan visar vad som ingår.',
    },
  },
  {
    id: 'faq-guarantee',
    q: { en: 'What if the person leaves early?', de: 'Was passiert, wenn die Person früh kündigt?', sv: 'Vad händer om personen slutar tidigt?' },
    a: {
      en: 'Every direct hire comes with {{guarantee_months}} replacement guarantee. If a hire leaves for reasons on their side within that period, we find a replacement at no extra fee.',
      de: 'Jede Direktanstellung ist mit {{guarantee_months}} Ersatzgarantie abgesichert. Geht die Fachkraft in diesem Zeitraum aus eigenen Gründen, suchen wir ohne Zusatzgebühr Ersatz.',
      sv: 'Varje direktrekrytering har {{guarantee_months}} ersättningsgaranti. Slutar personen av egna skäl inom perioden hittar vi en ersättare utan extra kostnad.',
    },
  },
  {
    id: 'faq-verified',
    q: { en: 'What does “BackSkill Verified” mean?', de: 'Was bedeutet „BackSkill Verified“?', sv: 'Vad betyder ”BackSkill Verified”?' },
    a: {
      en: 'Four checks before you see a candidate: credentials verified at source, a practical skills test for the role, two reference calls with former employers, and a language test rated on the CEFR scale by an accredited provider.',
      de: 'Vier Prüfungen, bevor Sie eine Fachkraft sehen: Nachweise an der Quelle geprüft, ein praktischer Fachtest für den Beruf, zwei Referenzgespräche mit früheren Arbeitgebern und ein Sprachtest nach GER durch einen akkreditierten Anbieter.',
      sv: 'Fyra kontroller innan du ser en kandidat: meriter verifierade vid källan, ett praktiskt yrkestest, två referenssamtal med tidigare arbetsgivare och ett språktest enligt GERS från en ackrediterad anordnare.',
    },
  },
  {
    id: 'faq-language',
    q: { en: 'What language level do candidates have?', de: 'Welches Sprachniveau haben die Fachkräfte?', sv: 'Vilken språknivå har kandidaterna?' },
    a: {
      en: 'We agree the level per role. Regulated care roles typically need B2 in the local language. Hospitality, logistics and trades roles often start at A2–B1, plus job-language training through BackSkill Onboard. Every dossier states the tested level and the test date.',
      de: 'Das Niveau legen wir pro Beruf fest. Reglementierte Pflegeberufe brauchen in der Regel B2. In Gastronomie, Logistik und Handwerk reicht oft A2–B1, ergänzt durch Fachsprach-Training mit BackSkill Onboard. Jedes Dossier nennt das geprüfte Niveau und das Prüfungsdatum.',
      sv: 'Nivån bestäms per yrke. Reglerade vårdyrken kräver oftast B2 i det lokala språket. Inom restaurang, logistik och hantverk räcker ofta A2–B1, kompletterat med yrkesspråk via BackSkill Onboard. Varje profil anger testad nivå och testdatum.',
    },
  },
  {
    id: 'faq-fees-candidate',
    q: { en: 'Do candidates pay any fees?', de: 'Zahlen Fachkräfte Gebühren?', sv: 'Betalar kandidaterna några avgifter?' },
    a: {
      en: 'No. We follow the employer-pays principle. Candidates never pay recruitment fees, and our fair recruitment policy and complaints procedure are public.',
      de: 'Nein. Wir folgen dem Employer-Pays-Prinzip: Fachkräfte zahlen nie Vermittlungsgebühren. Unsere Grundsätze zur fairen Anwerbung und unser Beschwerdeverfahren sind öffentlich.',
      sv: 'Nej. Vi följer principen att arbetsgivaren betalar. Kandidater betalar aldrig rekryteringsavgifter, och vår policy och vårt klagomålsförfarande är offentliga.',
    },
  },
  {
    id: 'faq-markets',
    q: { en: 'Which countries do you cover?', de: 'In welchen Ländern sind Sie aktiv?', sv: 'Vilka länder täcker ni?' },
    a: {
      en: 'We place skilled workers with employers in Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia and Lithuania.',
      de: 'Wir vermitteln Fachkräfte an Arbeitgeber in Deutschland, Österreich, der Schweiz, Schweden, Norwegen, Dänemark, Finnland, Estland, Lettland und Litauen.',
      sv: 'Vi placerar yrkesfolk hos arbetsgivare i Tyskland, Österrike, Schweiz, Sverige, Norge, Danmark, Finland, Estland, Lettland och Litauen.',
    },
  },
  {
    id: 'faq-recognition',
    q: { en: 'Who handles recognition of qualifications?', de: 'Wer kümmert sich um die Anerkennung?', sv: 'Vem sköter legitimation och erkännande?' },
    a: {
      en: 'We do. We prepare and file the application with the competent authority in your market, track deadlines, and plan any compensation measure (adaptation course or knowledge test) with you.',
      de: 'Wir. Wir bereiten den Antrag bei der zuständigen Behörde vor, reichen ihn ein, überwachen die Fristen und planen mit Ihnen eine nötige Ausgleichsmaßnahme (Anpassungslehrgang oder Kenntnisprüfung).',
      sv: 'Vi gör det. Vi förbereder och skickar in ansökan till rätt myndighet, bevakar tidsfrister och planerar eventuella kompletterande åtgärder med er.',
    },
  },
  {
    id: 'faq-temp',
    q: { en: 'Why not use a temp agency?', de: 'Warum nicht einfach Zeitarbeit?', sv: 'Varför inte bara anlita ett bemanningsföretag?' },
    a: {
      en: 'Temp staff fill this week. BackSkill builds your team for the next years: people on your own contract, verified before arrival, with onboarding that starts before day one. Over 24 months the cost per filled position is usually lower. The calculator shows it with your numbers.',
      de: 'Zeitarbeit füllt diese Woche. BackSkill baut Ihr Team für die nächsten Jahre: Fachkräfte mit Ihrem eigenen Vertrag, vor der Einreise geprüft, mit Onboarding vor dem ersten Tag. Über 24 Monate sind die Kosten pro besetzter Stelle meist niedriger. Der Rechner zeigt es mit Ihren Zahlen.',
      sv: 'Bemanning löser veckan. BackSkill bygger ert team för kommande år: medarbetare på ert eget avtal, verifierade före ankomst och introducerade före första dagen. Över 24 månader blir kostnaden per tillsatt tjänst oftast lägre. Kalkylen visar det med era siffror.',
    },
  },
  {
    id: 'faq-what-you-do',
    q: { en: 'What do we need to do ourselves?', de: 'Was müssen wir selbst tun?', sv: 'Vad behöver vi göra själva?' },
    a: {
      en: 'Brief us, interview the three dossiers for each position, sign the contract, and help with housing if you can. Everything else, including paperwork, appointments and onboarding courses, sits with us.',
      de: 'Uns briefen, die drei Dossiers je Stelle interviewen, den Vertrag unterschreiben und, wenn möglich, bei der Wohnungssuche helfen. Alles andere, also Unterlagen, Termine und Onboarding-Kurse, liegt bei uns.',
      sv: 'Ge oss ett tydligt behov, intervjua de tre profilerna per tjänst, skriv avtalet och hjälp gärna till med boende. Resten – papper, möten och introduktionskurser – sköter vi.',
    },
  },
  {
    id: 'faq-human',
    q: { en: 'Who decides which candidates we see?', de: 'Wer entscheidet, welche Fachkräfte wir sehen?', sv: 'Vem bestämmer vilka kandidater vi får se?' },
    a: {
      en: 'People. Our assessors run and document the checks, and you make the hiring decision. We use automation for documents, scheduling and answering questions, never to rank or reject candidates.',
      de: 'Menschen. Unsere Prüferinnen und Prüfer führen und dokumentieren die Prüfungen, die Einstellungsentscheidung treffen Sie. Automatisierung nutzen wir für Unterlagen, Termine und Antworten, nie zum Bewerten oder Aussortieren von Fachkräften.',
      sv: 'Människor. Våra bedömare genomför och dokumenterar kontrollerna, och ni fattar anställningsbeslutet. Automatisering används för dokument, bokningar och svar, aldrig för att rangordna eller välja bort kandidater.',
    },
  },
]

export function faqById(id: string) {
  return FAQ.find((f) => f.id === id)
}
