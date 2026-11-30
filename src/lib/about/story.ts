import type { Locale } from "../../i18n";

/**
 * Text der Seite „Über mich“ (/about und /en/about).
 *
 * Roter Faden: Technik, mit der andere arbeiten. Die Seite erzählt die Geschichte hinter dem
 * Lebenslauf und spricht alle an, für die ich arbeite. Stationen und Zahlen stammen aus den
 * Collections `work` und `education`; „bis zu 80 Entwickler“, der Inhalt der Bachelorarbeit und der
 * Schritt in die Selbstständigkeit sind Arnes eigene Angaben vom 30.11.2026.
 * Laufende Auftraggeber werden hier nicht genannt, auch nicht umschrieben.
 */
interface Station {
  years: string;
  title: string;
  text: string;
}

interface Chapter {
  title: string;
  text?: string;
  stations: Station[];
}

interface Offer {
  title: string;
  text: string;
  link?: { href: string; label: string };
}

interface Story {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string[];
  chapters: Chapter[];
  design: { title: string; text: string; link: { href: string; label: string } };
  offersTitle: string;
  offers: Offer[];
  request: { href: string; label: string };
  cvLabel: string;
}

export const story: Record<Locale, Story> = {
  de: {
    metaTitle: "Über mich | Arne Wiese",
    metaDescription:
      "Von der Energietechnik über Messdaten und Onlinehandel bis zu KI-Systemen: der Weg von Arne Wiese, seit Ende 2019 freiberuflicher Software Engineer.",
    title: "Technik, mit der andere arbeiten",
    intro: [
      "Ich habe Energietechnik studiert, Sensoren in Betrieb genommen, an Onlineshops gearbeitet und an einer Plattform für andere Entwickler. Das sind viele Richtungen, aber eines verbindet sie: Andere arbeiten mit dem, was ich entwickle.",
      "Energietechnik, Elektrotechnik und Software gehen für mich Hand in Hand.",
    ],
    chapters: [
      {
        title: "Schule und Studium",
        stations: [
          {
            years: "2003–2006",
            title: "Abitur am Technischen Gymnasium Oldenburg",
            text: "Allgemeine Hochschulreife an einer Schule mit technischem Schwerpunkt. Meine Leistungskurse waren Mathematik und Informatik.",
          },
          {
            years: "2007–2010",
            title: "Bachelor in Energietechnik, Fachhochschule Münster",
            text: "Meine Bachelorarbeit war im Kern eine Machbarkeitsstudie in einem größeren Produktionsunternehmen: Lässt sich dort ein Blockheizkraftwerk wirtschaftlich betreiben, wenn die Galvanik seine Abwärme nutzt und es dadurch hoch ausgelastet ist?",
          },
          {
            years: "2011–2014",
            title: "Master in Energy Science and Technology, Universität Bayreuth",
            text: "In der Masterarbeit ging es um ein webbasiertes System zur Überwachung von Werkzeugmaschinen. Damit begann mein Weg in die Softwareentwicklung. Während eines Auslandssemesters an der KTH in Stockholm habe ich bei Scania die automatische Qualitätskontrolle von Lkw-Dieselmotoren analysiert.",
          },
        ],
      },
      {
        title: "Angestellt",
        stations: [
          {
            years: "2013–2015",
            title: "Ingenieur für Energiedatenmanagement bei TIGEV",
            text: "Ich habe Messkonzepte geplant, Datenlogger und Sensoren vor Ort in Betrieb genommen und ein webbasiertes System für Energiedaten entwickelt.",
          },
          {
            years: "2015–2017",
            title: "Softwareentwickler bei sipgate",
            text: "Schnittstellen, Microservices und Oberflächen für Telefonie-Anwendungen.",
          },
          {
            years: "2017–2019",
            title: "Lead Frontend Engineer bei Energybox",
            text: "Eine IoT-Plattform, mit der Kunden weltweit ihre Energiedaten überwachen, samt einer Bibliothek mit über 150 React-Komponenten. Ab Februar 2019 habe ich das Frontend-Team geleitet.",
          },
          {
            years: "2019",
            title: "Senior Frontend Developer bei Douglas",
            text: "Neue Funktionen für den Onlineshop, dazu Workshops, Bewerbungsgespräche und die Einarbeitung neuer Entwickler.",
          },
        ],
      },
      {
        title: "Selbstständig seit Ende 2019",
        text: "Ende 2019 habe ich meine Festanstellung aufgegeben. Seitdem arbeite ich Vollzeit als Freiberufler, oft dort, wo es um Architektur und Plattformen geht.",
        stations: [
          {
            years: "2019–2021",
            title: "Product Owner und Software-Architekt bei carIT",
            text: "Erst habe ich zwischen Fachseite und Entwicklung vermittelt, dann die Architektur für eine neue Fahrzeugplattform mit mehrstufigem Checkout verantwortet.",
          },
          {
            years: "2021–2022",
            title: "Projekte bei Frontnow und Douglas",
            text: "Bei Frontnow habe ich die Entwicklung einer B2B-Plattform geleitet, bei Douglas Videos zum Einkaufen in den Onlineshop eingebaut.",
          },
          {
            years: "2023–2024",
            title: "Plattform-Team bei Douglas",
            text: "Im Plattform-Team sind die eigenen Entwickler die Kunden, bei Douglas bis zu 80. Für sie habe ich an gemeinsamen Komponenten, Richtlinien, Tests und schnelleren Builds gearbeitet.",
          },
          {
            years: "2024–2025",
            title: "Senior AI Software Engineer bei Frontnow",
            text: "Ein KI-System, das für Onlineshops jeweils mehr als 100.000 Produkte automatisch mit Daten anreichert, vom Backend bis zur Oberfläche.",
          },
          {
            years: "Seit Ende 2025",
            title: "Gründer von Studio Nordwerk",
            text: "Für Software, eigene Produkte und als neues Feld Erkennung direkt am Gerät. Projekte als Freiberufler nehme ich weiter an.",
          },
        ],
      },
    ],
    design: {
      title: "Und die Gestaltung?",
      text: "Studiert habe ich sie nicht. Mein Blick dafür kommt aus der Arbeit an Oberflächen und Komponenten-Bibliotheken und aus meinem Interesse an Möbeln und Designklassikern. Wie das aussieht, zeigen meine Produkte.",
      link: { href: "https://wiesson.dev", label: "Produkte ansehen" },
    },
    offersTitle: "Wobei ich helfen kann",
    offers: [
      {
        title: "Plattformen und Architektur",
        text: "Für Teams, die eine gemeinsame Grundlage brauchen, und für Vorhaben, bei denen zuerst die Architektur stehen muss.",
      },
      {
        title: "Onlinehandel",
        text: "Von neuen Funktionen im Shop bis zu Systemen, die große Mengen an Produktdaten anreichern.",
      },
      {
        title: "Energie, Messdaten und Geräte",
        text: "Software für Energiedaten, Sensoren und IoT. Zur Erkennung direkt am Gerät suche ich mit Studio Nordwerk Pilotpartner.",
        link: { href: "https://www.nordwerk.studio/erkennung", label: "Zur Erkennung am Gerät" },
      },
      {
        title: "KI in echten Abläufen",
        text: "Systeme mit KI-Agenten für den produktiven Einsatz, mit Qualitätsprüfung und verständlicher Oberfläche.",
      },
    ],
    request: { href: "mailto:arne@wiese.me?subject=Projektanfrage", label: "Projekt anfragen" },
    cvLabel: "Lebenslauf ansehen",
  },
  en: {
    metaTitle: "About me | Arne Wiese",
    metaDescription:
      "From energy engineering to measurement data, e-commerce and AI systems: the path of Arne Wiese, freelance software engineer since late 2019.",
    title: "Technology that other people work with",
    intro: [
      "I studied energy engineering, commissioned sensors, worked on online shops and on a platform for other developers. These are many directions, but they have one thing in common: other people work with what I develop.",
      "To me, energy engineering, electrical engineering and software go hand in hand.",
    ],
    chapters: [
      {
        title: "School and university",
        stations: [
          {
            years: "2003–2006",
            title: "Abitur at the technical secondary school in Oldenburg",
            text: "General university entrance qualification at a school with a technical focus. My advanced courses were mathematics and computer science.",
          },
          {
            years: "2007–2010",
            title:
              "Bachelor's degree in energy engineering, Münster University of Applied Sciences",
            text: "My bachelor's thesis was essentially a feasibility study at a larger manufacturing company: could it run a combined heat and power plant economically if its electroplating process used the waste heat and kept the plant highly utilised?",
          },
          {
            years: "2011–2014",
            title: "Master's degree in Energy Science and Technology, University of Bayreuth",
            text: "My master's thesis was about a web-based system for monitoring machine tools. That was the start of my path into software development. During a semester at KTH in Stockholm, I analysed the automatic quality control of truck diesel engines at Scania.",
          },
        ],
      },
      {
        title: "Employed",
        stations: [
          {
            years: "2013–2015",
            title: "Energy data management engineer at TIGEV",
            text: "I planned measurement concepts, commissioned data loggers and sensors on site and developed a web-based system for energy data.",
          },
          {
            years: "2015–2017",
            title: "Software developer at sipgate",
            text: "APIs, microservices and user interfaces for telephony applications.",
          },
          {
            years: "2017–2019",
            title: "Lead Frontend Engineer at Energybox",
            text: "An IoT platform that customers around the world use to monitor their energy data, including a library of more than 150 React components. I led the frontend team from February 2019.",
          },
          {
            years: "2019",
            title: "Senior Frontend Developer at Douglas",
            text: "New features for the online shop, plus workshops, technical interviews and onboarding new developers.",
          },
        ],
      },
      {
        title: "Self-employed since late 2019",
        text: "At the end of 2019 I gave up my permanent position. I have worked full-time as a freelancer ever since, often where architecture and platforms matter.",
        stations: [
          {
            years: "2019–2021",
            title: "Product owner and software architect at carIT",
            text: "I first coordinated between business and development, then took responsibility for the architecture of a new vehicle platform with a multi-step checkout.",
          },
          {
            years: "2021–2022",
            title: "Projects at Frontnow and Douglas",
            text: "At Frontnow I led the development of a B2B platform. At Douglas I added shoppable videos to the online shop.",
          },
          {
            years: "2023–2024",
            title: "Platform team at Douglas",
            text: "A platform team's customers are the company's own developers, up to 80 of them at Douglas. For them I worked on shared components, guidelines, tests and faster builds.",
          },
          {
            years: "2024–2025",
            title: "Senior AI Software Engineer at Frontnow",
            text: "An AI system that automatically enriches more than 100,000 products per online shop with data, from the backend to the user interface.",
          },
          {
            years: "Since late 2025",
            title: "Founder of Studio Nordwerk",
            text: "For software, products of our own and, as a new field, on-device recognition. I continue to take on freelance projects.",
          },
        ],
      },
    ],
    design: {
      title: "What about design?",
      text: "I did not study it. My eye for it comes from working on user interfaces and component libraries, and from my interest in furniture and design classics. My products show what that looks like.",
      link: { href: "https://wiesson.dev", label: "View products" },
    },
    offersTitle: "How I can help",
    offers: [
      {
        title: "Platforms and architecture",
        text: "For teams that need a shared foundation, and for projects where the architecture has to come first.",
      },
      {
        title: "E-commerce",
        text: "From new shop features to systems that enrich large volumes of product data.",
      },
      {
        title: "Energy, measurement data and devices",
        text: "Software for energy data, sensors and IoT. With Studio Nordwerk, I am looking for pilot partners for on-device recognition.",
        link: {
          href: "https://www.nordwerk.studio/erkennung",
          label: "On-device recognition (in German)",
        },
      },
      {
        title: "AI in real workflows",
        text: "Systems with AI agents for production use, with quality checks and a clear user interface.",
      },
    ],
    request: { href: "mailto:arne@wiese.me?subject=Project%20request", label: "Request a project" },
    cvLabel: "View résumé",
  },
};
