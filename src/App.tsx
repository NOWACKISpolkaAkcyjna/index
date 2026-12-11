import { useEffect, useState } from "react";

type Language = "pl" | "en" | "de" | "uk";
type Theme = "light" | "dark";
type FontSize = "small" | "medium" | "large";

const copy = {
  pl: {
    language: "Język",
    appearance: "Wygląd",
    fontSize: "Rozmiar tekstu",
    light: "Tryb jasny",
    dark: "Tryb ciemny",
    sizeNames: ["Mały", "Średni", "Duży"],
    nav: ["O grupie", "Spółki", "Jak działamy", "Kontakt"],
    heroKicker: "Grupa kapitałowa",
    heroTitle: "Odpowiedzialnie zarządzamy wartością.",
    heroText:
      "Nowacki Group wyznacza wspólny kierunek dla dwóch wyspecjalizowanych spółek działających na rynku nieruchomości.",
    companiesButton: "Poznaj nasze spółki",
    contactButton: "Skontaktuj się",
    scopeLabel: "Zakres działalności",
    scope: ["Rozwój inwestycji", "Sprzedaż nieruchomości", "Zarządzanie strategiczne"],
    aboutKicker: "O grupie",
    aboutTitle: "Dwie kompetencje. Jedna odpowiedzialna strategia.",
    aboutText:
      "Łączymy wiedzę deweloperską i doświadczenie rynku nieruchomości. Zapewniamy spółkom wspólny kierunek, zaplecze biznesowe i warunki do stabilnego, długofalowego rozwoju.",
    aboutPoints: [
      ["Spójna strategia", "Koordynujemy rozwój obu marek i dbamy o wspólny standard działania."],
      [
        "Długofalowa perspektywa",
        "Podejmujemy decyzje z myślą o trwałej wartości dla klientów i partnerów.",
      ],
      [
        "Odpowiedzialne zarządzanie",
        "Łączymy ambicję biznesową z transparentnością i kontrolą jakości.",
      ],
    ],
    companiesKicker: "Spółki grupy",
    companiesTitle: "Specjalistyczne marki, wspólne standardy.",
    developmentType: "Deweloper",
    developmentText:
      "Kompleksowa realizacja inwestycji mieszkaniowych — od analizy lokalizacji i przygotowania projektu po oddanie gotowej przestrzeni.",
    developmentServices: ["Inwestycje mieszkaniowe", "Rozwój projektów", "Koordynacja realizacji"],
    estateType: "Nieruchomości",
    estateText:
      "Profesjonalne wsparcie w sprzedaży i zakupie nieruchomości, oparte na znajomości rynku, dyskrecji i indywidualnym doradztwie.",
    estateServices: ["Sprzedaż nieruchomości", "Doradztwo", "Obsługa klientów"],
    learnMore: "Dowiedz się więcej",
    modelKicker: "Jak działamy",
    modelTitle: "Prosty model współpracy.",
    steps: [
      ["Rozpoznajemy potrzeby", "Zaczynamy od rozmowy, analizy celu i rzetelnej oceny możliwości."],
      [
        "Dobieramy kompetencje",
        "Kierujemy projekt do właściwego zespołu i jasno określamy zakres działań.",
      ],
      [
        "Prowadzimy do rezultatu",
        "Koordynujemy proces, raportujemy postępy i dbamy o standard wykonania.",
      ],
    ],
    contactKicker: "Kontakt",
    contactTitle: "Porozmawiajmy o współpracy.",
    contactText:
      "Jeśli szukasz partnera inwestycyjnego, nieruchomości lub chcesz poznać nasze projekty, napisz do nas.",
    writeToUs: "Napisz do nas",
    privacy: "Polityka prywatności",
    rights: "Wszelkie prawa zastrzeżone.",
    footerLabels: ["Siedziba", "Telefon", "E-mail", "Godziny pracy"],
    hours: "Pon–Pt, 9:00–17:00",
    address: "ul. Marszałkowska 100, 00-026 Warszawa, Polska",
    back: "Wróć na stronę główną",
    privacyTitle: "Polityka prywatności",
    privacyUpdated: "Ostatnia aktualizacja: 1 stycznia 2027",
    privacySections: [
      [
        "Administrator danych",
        "Administratorem danych osobowych jest Nowacki Group sp. z o.o. z siedzibą w Warszawie, ul. Marszałkowska 100. Kontakt w sprawach danych: kontakt@nowackigroup.pl.",
      ],
      [
        "Zakres i cel przetwarzania",
        "Przetwarzamy dane przekazane w wiadomościach e-mail i podczas rozmów telefonicznych, takie jak imię, nazwisko, adres e-mail i numer telefonu. Wykorzystujemy je wyłącznie do odpowiedzi na zapytania oraz prowadzenia korespondencji handlowej.",
      ],
      [
        "Podstawa prawna i okres przechowywania",
        "Dane przetwarzamy na podstawie prawnie uzasadnionego interesu administratora oraz Twojej zgody, jeśli jest wymagana. Przechowujemy je przez czas niezbędny do realizacji celu, a następnie przez okres wymagany przepisami prawa.",
      ],
      [
        "Twoje prawa",
        "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu. Przysługuje Ci także skarga do Prezesa Urzędu Ochrony Danych Osobowych.",
      ],
      [
        "Pliki cookies i ustawienia",
        "Strona zapisuje w przeglądarce wyłącznie Twoje preferencje: język, tryb jasny lub ciemny oraz rozmiar tekstu. Nie używamy cookies reklamowych.",
      ],
      [
        "Odbiorcy danych",
        "Dane nie są sprzedawane. Mogą być udostępniane wyłącznie zaufanym podmiotom wspierającym naszą działalność, w zakresie niezbędnym do realizacji usług.",
      ],
    ],
  },
  en: {
    language: "Language",
    appearance: "Appearance",
    fontSize: "Text size",
    light: "Light mode",
    dark: "Dark mode",
    sizeNames: ["Small", "Medium", "Large"],
    nav: ["About", "Companies", "How we work", "Contact"],
    heroKicker: "Capital group",
    heroTitle: "We manage value responsibly.",
    heroText:
      "Nowacki Group sets a shared direction for two specialist companies operating in the real estate market.",
    companiesButton: "Explore our companies",
    contactButton: "Contact us",
    scopeLabel: "Our scope",
    scope: ["Investment development", "Property sales", "Strategic management"],
    aboutKicker: "About the group",
    aboutTitle: "Two areas of expertise. One responsible strategy.",
    aboutText:
      "We combine development knowledge with real estate market experience. We provide our companies with shared direction, business support and the conditions for stable, long-term growth.",
    aboutPoints: [
      [
        "A consistent strategy",
        "We coordinate both brands and maintain a common operating standard.",
      ],
      [
        "A long-term perspective",
        "We make decisions with lasting value for clients and partners in mind.",
      ],
      [
        "Responsible management",
        "We combine business ambition with transparency and quality control.",
      ],
    ],
    companiesKicker: "Group companies",
    companiesTitle: "Specialist brands, shared standards.",
    developmentType: "Property development",
    developmentText:
      "End-to-end residential projects — from location analysis and design preparation to delivery of the completed space.",
    developmentServices: [
      "Residential investments",
      "Project development",
      "Delivery coordination",
    ],
    estateType: "Real estate",
    estateText:
      "Professional support in property sales and purchases, based on market knowledge, discretion and individual advice.",
    estateServices: ["Property sales", "Advisory", "Client service"],
    learnMore: "Learn more",
    modelKicker: "How we work",
    modelTitle: "A simple cooperation model.",
    steps: [
      [
        "We identify needs",
        "We begin with a conversation, goal analysis and a reliable assessment of options.",
      ],
      ["We select expertise", "We assign the right team and clearly define the scope of work."],
      ["We deliver results", "We coordinate the process, report progress and safeguard quality."],
    ],
    contactKicker: "Contact",
    contactTitle: "Let's talk about working together.",
    contactText:
      "If you are looking for an investment partner, a property or want to learn about our projects, write to us.",
    writeToUs: "Write to us",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
    footerLabels: ["Headquarters", "Phone", "Email", "Opening hours"],
    hours: "Mon–Fri, 9:00–17:00",
    address: "100 Marszałkowska St., 00-026 Warsaw, Poland",
    back: "Back to homepage",
    privacyTitle: "Privacy policy",
    privacyUpdated: "Last updated: 1 January 2027",
    privacySections: [
      [
        "Data controller",
        "The controller of personal data is Nowacki Group sp. z o.o., based in Warsaw, 100 Marszałkowska St. Data enquiries: kontakt@nowackigroup.pl.",
      ],
      [
        "Scope and purpose of processing",
        "We process data provided in emails and phone calls, such as your name, email address and phone number. We use it solely to respond to enquiries and conduct business correspondence.",
      ],
      [
        "Legal basis and retention",
        "We process data based on our legitimate interest and, where required, your consent. We retain it for as long as necessary for its purpose and then for the period required by law.",
      ],
      [
        "Your rights",
        "You have the right to access, rectify, erase, restrict, port and object to the processing of your data. You may also lodge a complaint with the Polish data protection authority (UODO).",
      ],
      [
        "Cookies and settings",
        "This website stores only your preferences in the browser: language, light or dark mode and text size. We do not use advertising cookies.",
      ],
      [
        "Data recipients",
        "We do not sell data. It may be shared only with trusted partners supporting our business, to the extent necessary to provide services.",
      ],
    ],
  },
  de: {
    language: "Sprache",
    appearance: "Darstellung",
    fontSize: "Textgröße",
    light: "Heller Modus",
    dark: "Dunkler Modus",
    sizeNames: ["Klein", "Mittel", "Groß"],
    nav: ["Über uns", "Unternehmen", "Arbeitsweise", "Kontakt"],
    heroKicker: "Unternehmensgruppe",
    heroTitle: "Wir managen Werte verantwortungsvoll.",
    heroText:
      "Die Nowacki Group gibt zwei spezialisierten Unternehmen auf dem Immobilienmarkt eine gemeinsame Richtung.",
    companiesButton: "Unsere Unternehmen",
    contactButton: "Kontakt aufnehmen",
    scopeLabel: "Tätigkeitsbereich",
    scope: ["Projektentwicklung", "Immobilienverkauf", "Strategisches Management"],
    aboutKicker: "Über die Gruppe",
    aboutTitle: "Zwei Kompetenzen. Eine verantwortungsvolle Strategie.",
    aboutText:
      "Wir verbinden Bauträgerwissen mit Erfahrung am Immobilienmarkt. Unseren Unternehmen bieten wir eine gemeinsame Ausrichtung, geschäftliche Unterstützung und stabile Wachstumsbedingungen.",
    aboutPoints: [
      ["Konsistente Strategie", "Wir koordinieren beide Marken und sichern gemeinsame Standards."],
      [
        "Langfristige Perspektive",
        "Unsere Entscheidungen schaffen bleibenden Wert für Kunden und Partner.",
      ],
      [
        "Verantwortung",
        "Wir verbinden geschäftlichen Anspruch mit Transparenz und Qualitätskontrolle.",
      ],
    ],
    companiesKicker: "Unternehmen der Gruppe",
    companiesTitle: "Spezialisierte Marken, gemeinsame Standards.",
    developmentType: "Projektentwicklung",
    developmentText:
      "Ganzheitliche Wohnprojekte — von Standortanalyse und Planung bis zur Übergabe der fertigen Räume.",
    developmentServices: ["Wohninvestitionen", "Projektentwicklung", "Ausführungskoordination"],
    estateType: "Immobilien",
    estateText:
      "Professionelle Unterstützung beim Verkauf und Kauf von Immobilien – marktkompetent, diskret und individuell.",
    estateServices: ["Immobilienverkauf", "Beratung", "Kundenbetreuung"],
    learnMore: "Mehr erfahren",
    modelKicker: "Arbeitsweise",
    modelTitle: "Ein einfaches Kooperationsmodell.",
    steps: [
      [
        "Bedarf verstehen",
        "Wir beginnen mit einem Gespräch und einer fundierten Analyse der Möglichkeiten.",
      ],
      [
        "Kompetenzen wählen",
        "Wir stellen das richtige Team zusammen und definieren den Leistungsumfang.",
      ],
      ["Ergebnisse liefern", "Wir koordinieren den Prozess, berichten und sichern die Qualität."],
    ],
    contactKicker: "Kontakt",
    contactTitle: "Sprechen wir über Zusammenarbeit.",
    contactText:
      "Wenn Sie einen Investitionspartner oder eine Immobilie suchen oder unsere Projekte kennenlernen möchten, schreiben Sie uns.",
    writeToUs: "Nachricht senden",
    privacy: "Datenschutz",
    rights: "Alle Rechte vorbehalten.",
    footerLabels: ["Firmensitz", "Telefon", "E-Mail", "Öffnungszeiten"],
    hours: "Mo–Fr, 9:00–17:00",
    address: "ul. Marszałkowska 100, 00-026 Warschau, Polen",
    back: "Zurück zur Startseite",
    privacyTitle: "Datenschutzerklärung",
    privacyUpdated: "Zuletzt aktualisiert: 1. Januar 2027",
    privacySections: [
      [
        "Verantwortlicher",
        "Verantwortlicher für personenbezogene Daten ist die Nowacki Group sp. z o.o. mit Sitz in Warschau, ul. Marszałkowska 100. Datenschutzanfragen: kontakt@nowackigroup.pl.",
      ],
      [
        "Umfang und Zweck der Verarbeitung",
        "Wir verarbeiten Daten, die Sie uns per E-Mail oder Telefon mitteilen, etwa Name, E-Mail-Adresse und Telefonnummer. Wir nutzen sie ausschließlich zur Beantwortung von Anfragen und für die Geschäftskorrespondenz.",
      ],
      [
        "Rechtsgrundlage und Speicherdauer",
        "Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses und, soweit erforderlich, Ihrer Einwilligung. Wir speichern Daten so lange, wie es der Zweck erfordert, und danach gemäß gesetzlichen Fristen.",
      ],
      [
        "Ihre Rechte",
        "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Zudem können Sie sich bei der polnischen Datenschutzbehörde (UODO) beschweren.",
      ],
      [
        "Cookies und Einstellungen",
        "Diese Website speichert im Browser nur Ihre Präferenzen: Sprache, hellen oder dunklen Modus und Textgröße. Werbe-Cookies verwenden wir nicht.",
      ],
      [
        "Datenempfänger",
        "Wir verkaufen keine Daten. Sie werden nur an vertrauenswürdige Partner weitergegeben, die unser Geschäft unterstützen, soweit dies zur Leistungserbringung erforderlich ist.",
      ],
    ],
  },
  uk: {
    language: "Мова",
    appearance: "Вигляд",
    fontSize: "Розмір тексту",
    light: "Світлий режим",
    dark: "Темний режим",
    sizeNames: ["Малий", "Середній", "Великий"],
    nav: ["Про групу", "Компанії", "Як ми працюємо", "Контакти"],
    heroKicker: "Група компаній",
    heroTitle: "Ми відповідально управляємо цінністю.",
    heroText:
      "Nowacki Group визначає спільний напрямок для двох спеціалізованих компаній, що працюють на ринку нерухомості.",
    companiesButton: "Наші компанії",
    contactButton: "Зв'язатися",
    scopeLabel: "Сфера діяльності",
    scope: ["Розвиток інвестицій", "Продаж нерухомості", "Стратегічне управління"],
    aboutKicker: "Про групу",
    aboutTitle: "Дві компетенції. Одна відповідальна стратегія.",
    aboutText:
      "Ми поєднуємо досвід девелопменту та ринку нерухомості. Забезпечуємо компаніям спільний напрямок, бізнес-підтримку та умови для стабільного розвитку.",
    aboutPoints: [
      ["Єдина стратегія", "Координуємо розвиток обох брендів і підтримуємо спільні стандарти."],
      [
        "Довгостроковий погляд",
        "Приймаємо рішення, що створюють тривалу цінність для клієнтів і партнерів.",
      ],
      ["Відповідальне управління", "Поєднуємо бізнес-амбіції з прозорістю та контролем якості."],
    ],
    companiesKicker: "Компанії групи",
    companiesTitle: "Спеціалізовані бренди, спільні стандарти.",
    developmentType: "Девелопмент",
    developmentText:
      "Комплексна реалізація житлових проєктів — від аналізу локації та підготовки до здачі готового простору.",
    developmentServices: ["Житлові інвестиції", "Розвиток проєктів", "Координація реалізації"],
    estateType: "Нерухомість",
    estateText:
      "Професійна підтримка купівлі та продажу нерухомості на основі знання ринку, конфіденційності й персональних порад.",
    estateServices: ["Продаж нерухомості", "Консультації", "Обслуговування клієнтів"],
    learnMore: "Дізнатися більше",
    modelKicker: "Як ми працюємо",
    modelTitle: "Проста модель співпраці.",
    steps: [
      ["Визначаємо потреби", "Починаємо з розмови, аналізу мети та реальної оцінки можливостей."],
      ["Добираємо компетенції", "Залучаємо відповідну команду й чітко визначаємо обсяг робіт."],
      ["Досягаємо результату", "Координуємо процес, звітуємо про прогрес і контролюємо якість."],
    ],
    contactKicker: "Контакти",
    contactTitle: "Поговорімо про співпрацю.",
    contactText:
      "Якщо ви шукаєте інвестиційного партнера, нерухомість або хочете дізнатися про наші проєкти, напишіть нам.",
    writeToUs: "Написати нам",
    privacy: "Політика конфіденційності",
    rights: "Усі права захищені.",
    footerLabels: ["Головний офіс", "Телефон", "Електронна пошта", "Години роботи"],
    hours: "Пн–Пт, 9:00–17:00",
    address: "вул. Маршалковська 100, 00-026 Варшава, Польща",
    back: "Повернутися на головну",
    privacyTitle: "Політика конфіденційності",
    privacyUpdated: "Останнє оновлення: 1 січня 2027",
    privacySections: [
      [
        "Адміністратор даних",
        "Адміністратором персональних даних є Nowacki Group sp. z o.o. з головним офісом у Варшаві, вул. Маршалковська 100. Питання щодо даних: kontakt@nowackigroup.pl.",
      ],
      [
        "Обсяг і мета обробки",
        "Ми обробляємо дані, надані в електронних листах і під час телефонних розмов: ім'я, адресу електронної пошти та номер телефону. Використовуємо їх лише для відповіді на запити та ділового листування.",
      ],
      [
        "Правова підстава і строк зберігання",
        "Дані обробляються на підставі законного інтересу адміністратора та, за потреби, вашої згоди. Ми зберігаємо їх стільки, скільки потрібно для мети, а потім упродовж строку, визначеного законом.",
      ],
      [
        "Ваші права",
        "Ви маєте право на доступ до даних, їх виправлення, видалення, обмеження обробки, перенесення та заперечення. Також можете подати скаргу до польського органу із захисту даних (UODO).",
      ],
      [
        "Файли cookie та налаштування",
        "Сайт зберігає у браузері лише ваші уподобання: мову, світлий або темний режим і розмір тексту. Рекламні cookie ми не використовуємо.",
      ],
      [
        "Отримувачі даних",
        "Ми не продаємо дані. Їх можна передавати лише надійним партнерам, які підтримують нашу діяльність, у межах, необхідних для надання послуг.",
      ],
    ],
  },
} as const;

const languageNames: Record<Language, string> = {
  pl: "PL — Polski",
  en: "EN — English",
  de: "DE — Deutsch",
  uk: "UA — Українська",
};

// Przykładowe notowania - podmień na dane z API giełdowego.
const stocks = [
  { symbol: "NWG", price: 84.6, change: 1.24 },
  { symbol: "Dom Development", price: 212.0, change: 0.38 },
  { symbol: "Echo Investment", price: 5.92, change: -0.67 },
  { symbol: "Atal", price: 46.3, change: 0.87 },
  { symbol: "Archicom", price: 31.5, change: -0.31 },
  { symbol: "Cavatina", price: 18.74, change: 0.54 },
];

const sizeValues: FontSize[] = ["small", "medium", "large"];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 10h14M12 5l5 5-5 5" />
  </svg>
);

const Sun = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="10" cy="10" r="3.2" />
    <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M16 4l-1.4 1.4M5.4 14.6 4 16" />
  </svg>
);

const Moon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M17 12.7A7 7 0 0 1 7.3 3 7 7 0 1 0 17 12.7Z" />
  </svg>
);

function App() {
  const [language, setLanguage] = useState<Language>(
    () => (localStorage.getItem("ng-language") as Language) || "pl",
  );
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem("ng-theme") as Theme) || "dark",
  );
  const [fontSize, setFontSize] = useState<FontSize>(
    () => (localStorage.getItem("ng-font-size") as FontSize) || "medium",
  );
  const t = copy[language];

  useEffect(() => {
    localStorage.setItem("ng-language", language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => localStorage.setItem("ng-theme", theme), [theme]);
  useEffect(() => localStorage.setItem("ng-font-size", fontSize), [fontSize]);

  const [isPrivacy, setIsPrivacy] = useState(() => window.location.hash === "#/privacy");

  useEffect(() => {
    const onHash = () => {
      const privacy = window.location.hash === "#/privacy";
      setIsPrivacy(privacy);
      if (privacy) window.scrollTo(0, 0);
      else {
        const id = window.location.hash.slice(1);
        setTimeout(
          () => (id ? document.getElementById(id)?.scrollIntoView() : window.scrollTo(0, 0)),
          0,
        );
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navLinks = ["about", "companies", "model", "contact"];

  return (
    <main className="site-shell" data-theme={theme} data-font-size={fontSize}>
      <div className="utility-bar" aria-label="Ustawienia strony">
        <div className="page-width utility-inner">
          <div className="ticker" aria-label="Notowania giełdowe">
            <div className="ticker-track">
              {[...stocks, ...stocks].map((stock, index) => (
                <span
                  className="ticker-item"
                  key={`${stock.symbol}-${index}`}
                  aria-hidden={index >= stocks.length}
                >
                  <b>{stock.symbol}</b>
                  {stock.price.toFixed(2)} PLN
                  <em className={stock.change >= 0 ? "up" : "down"}>
                    {stock.change >= 0 ? "▲" : "▼"} {Math.abs(stock.change).toFixed(2)}%
                  </em>
                </span>
              ))}
            </div>
          </div>
          <label className="language-control">
            <span>{t.language}</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              {Object.entries(languageNames).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <div className="utility-actions">
            <div className="size-control" aria-label={t.fontSize}>
              <span className="utility-label">{t.fontSize}</span>
              {sizeValues.map((size, index) => (
                <button
                  key={size}
                  type="button"
                  className={fontSize === size ? "active" : ""}
                  onClick={() => setFontSize(size)}
                  aria-label={t.sizeNames[index]}
                  aria-pressed={fontSize === size}
                >
                  A<span className="sr-only">{t.sizeNames[index]}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="theme-button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? t.light : t.dark}
              title={theme === "dark" ? t.light : t.dark}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
              <span className="hidden-label">{theme === "dark" ? t.light : t.dark}</span>
            </button>
          </div>
        </div>
      </div>

      <header className="main-header">
        <div className="page-width header-inner">
          <a href="#" className="brand" aria-label="Nowacki Group">
            <img src="/images/nowacki-group-logo.svg" alt="Nowacki Group" className="logo" />
          </a>
          <nav aria-label="Główna nawigacja">
            {navLinks.map((link, index) => (
              <a key={link} href={`#${link}`}>
                {t.nav[index]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {isPrivacy ? (
        <section className="section privacy">
          <div className="page-width privacy-inner">
            <a href="#" className="back-link">
              ← {t.back}
            </a>
            <p className="kicker">{t.privacyUpdated}</p>
            <h1>{t.privacyTitle}</h1>
            <div className="privacy-list">
              {t.privacySections.map(([title, text], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="hero">
            <div className="hero-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="page-width hero-layout">
              <div>
                <p className="kicker">{t.heroKicker}</p>
                <h1>{t.heroTitle}</h1>
                <p className="lead">{t.heroText}</p>
                <div className="hero-actions">
                  <a href="#companies" className="button primary">
                    {t.companiesButton}
                    <Arrow />
                  </a>
                  <a href="#contact" className="button secondary">
                    {t.contactButton}
                  </a>
                </div>
              </div>
              <aside className="scope-card">
                <p>{t.scopeLabel}</p>
                <ol>
                  {t.scope.map((item, index) => (
                    <li key={item}>
                      <span>0{index + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </section>

          <section id="about" className="section">
            <div className="page-width split-heading">
              <div>
                <p className="kicker">{t.aboutKicker}</p>
                <h2>{t.aboutTitle}</h2>
              </div>
              <p className="section-intro">{t.aboutText}</p>
            </div>
            <div className="page-width point-grid">
              {t.aboutPoints.map(([title, text], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="companies" className="section alt-section">
            <div className="page-width">
              <p className="kicker">{t.companiesKicker}</p>
              <h2>{t.companiesTitle}</h2>
              <div className="company-grid">
                {[
                  {
                    number: "01",
                    name: "Nowacki Development",
                    type: t.developmentType,
                    text: t.developmentText,
                    services: t.developmentServices,
                  },
                  {
                    number: "02",
                    name: "Nowacki Estate",
                    type: t.estateType,
                    text: t.estateText,
                    services: t.estateServices,
                  },
                ].map((company) => (
                  <article className="company" key={company.name}>
                    <div className="company-top">
                      <span>{company.number}</span>
                      <small>{company.type}</small>
                    </div>
                    <h3>{company.name}</h3>
                    <p>{company.text}</p>
                    <ul>
                      {company.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                    <a href="#contact">
                      {t.learnMore}
                      <Arrow />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="model" className="section">
            <div className="page-width model-layout">
              <div>
                <p className="kicker">{t.modelKicker}</p>
                <h2>{t.modelTitle}</h2>
              </div>
              <div className="steps">
                {t.steps.map(([title, text], index) => (
                  <article key={title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="contact-section">
            <div className="page-width contact-layout">
              <div>
                <p className="kicker">{t.contactKicker}</p>
                <h2>{t.contactTitle}</h2>
              </div>
              <div>
                <p>{t.contactText}</p>
                <a href="mailto:kontakt@nowackigroup.pl" className="email-link">
                  kontakt@nowackigroup.pl <Arrow />
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      <footer>
        <div className="page-width footer-main">
          <div className="footer-about">
            <img src="/images/nowacki-group-logo.svg" alt="Nowacki Group" className="logo" />
            <p>Nowacki Development · Nowacki Estate</p>
          </div>
          <address className="footer-contact">
            <div>
              <span>{t.footerLabels[0]}</span>
              <p>{t.address}</p>
            </div>
            <div>
              <span>{t.footerLabels[1]}</span>
              <a href="tel:+48221234567">+48 22 123 45 67</a>
            </div>
            <div>
              <span>{t.footerLabels[2]}</span>
              <a href="mailto:kontakt@nowackigroup.pl">kontakt@nowackigroup.pl</a>
            </div>
            <div>
              <span>{t.footerLabels[3]}</span>
              <p>{t.hours}</p>
            </div>
          </address>
        </div>
        <div className="footer-bottom">
          <div className="page-width footer-inner">
            <p>© 2027 Nowacki Group. {t.rights}</p>
            <a href="#/privacy">{t.privacy}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
