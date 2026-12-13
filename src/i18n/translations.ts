/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: roman@rnltlabs.de
 */

export type Lang = 'en' | 'de'

const en = {
  nav: {
    services: 'Work with me',
    proof: 'Proof',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    title: ['New tech hits different', 'when you ship it.'],
    subtitle: "Hi, I'm Roman. I build agentic AI systems.",
    ctaPrimary: 'Work with me',
    ctaSecondary: 'See the work',
    scrollHint: 'Scroll to content',
  },
  services: {
    eyebrow: 'Work with me',
    title: 'AI that actually works in your business',
    intro:
      'Whether you already use AI or are just getting started, I identify where it adds value in your business and build it into your daily workflows.',
    cards: [
      {
        icon: '🧩',
        title: 'Built around your process',
        text: 'I map how you work today, step by step, and build exactly that. There is nothing new to learn and nothing you have to work around.',
      },
      {
        icon: '🛠️',
        title: 'Made to run every day',
        text: 'Proper error handling, your own data, your branding. The kind of thing that holds up when you lean on it daily.',
      },
      {
        icon: '🤝',
        title: 'I build it, and I stay',
        text: 'After the setup I keep it running while the AI world keeps moving. You stay with your clients, I look after the system.',
      },
    ],
    howTitle: 'How it works',
    steps: [
      {
        title: 'Find the leverage',
        text: 'We look at how you work and where AI actually helps: what comes in, the decisions you make, what comes out.',
      },
      {
        title: 'Build',
        text: 'Each step becomes part of the system. The fixed logic sits in code, the judgment sits with the AI model.',
      },
      {
        title: 'Harden',
        text: 'Validation, error handling and your real data, so it holds up in practice and not only in a demo.',
      },
      {
        title: 'Deliver',
        text: 'Finished, branded output: documents, reports, decks, generated automatically and the same every time.',
      },
    ],
    forWhoLabel: 'Best fit',
    forWho:
      'agencies and companies that want to make complex workflows autonomous and repeatable, to save time, enable scale, and reduce operational load.',
    cta: 'Tell me about your process',
  },
  proof: {
    eyebrow: 'Proof',
    title: 'My projects',
    trust:
      "I'm doing my Master's in Business Informatics and work at SAP in Agentic AI Research, building multi-agent systems for enterprise. RNLT Labs is my own lab, where I build out in the open.",
    intro: 'Projects',
    projects: [
      {
        title: 'sorty',
        tag: 'Live',
        summary:
          'An AI document assistant, live on iOS, Android, macOS and Windows: scan your mail, then ask your whole folder questions in plain language. Under the hood runs an agentic loop modelled on Claude Code: an EU-hosted LLM (Mistral Large 4) uses native function calling to drive five tools (list, grep, hybrid search, read, view page) that execute on the user\'s device, so documents never land on a server. Every answer cites the exact line in the original, a second LLM-as-judge pass verifies it, and an eval harness of 400 real questions holds wrong answers at 0.5 %. An MCP server also connects Claude and ChatGPT to the local library.',
        link: 'https://sortyapp.eu/',
        linkLabel: 'Visit',
      },
      {
        title: 'Agentic SEO Harness',
        tag: 'AI workflow',
        summary:
          'A full SEO audit process built as an AI system, from the briefing all the way to finished, branded Word, PowerPoint and Excel reports. It runs as a Claude Code harness with its own data connections and a set of specialised agents.',
        link: undefined as string | undefined,
        linkLabel: undefined as string | undefined,
      },
      {
        title: 'Athletly',
        tag: 'Open source',
        summary:
          'An AI training coach built as an agentic multi-agent system: an agent is simply a Skill + a model. Capabilities are declared as modular Skills, each represented as a full SKILL.md folder (following the Agent Skills standard). A generator agent spawns an evaluator and iteratively refines outputs until an LLM-as-judge evaluation harness approves the result. With this coach, I cut my half-marathon from 1:39 to 1:28.',
        link: 'https://github.com/RomanRnlt/Athletly',
        linkLabel: 'GitHub',
        demo: 'https://athletly-web.vercel.app/plan',
        demoLabel: 'Live demo',
      },
      {
        title: 'Runicorn',
        tag: 'Live',
        summary:
          'A GPS-art tool for runners and cyclists: draw a route, export it as GPX, share your run. Live.',
        link: 'https://runicorn.io/',
        linkLabel: 'Visit',
      },
      {
        title: 'Massava',
        tag: 'MVP',
        summary:
          'A booking platform for service providers: scheduling, notifications and less admin. React, NestJS, PostgreSQL.',
        link: undefined,
        linkLabel: undefined,
      },
    ],
  },
  about: {
    title: 'About',
    paragraphs: [
      'What drives me is working on the gaps most people ignore: repetitive work, broken workflows, inefficient processes and opportunities hiding in plain sight.',
      'I enjoy the entire journey. Understanding the problem. Designing the system. Building it. Testing it. Shipping it. Taking full ownership from concept to launch and maintaining it over time.',
      'Diving into emerging technologies early helps me understand how they can accelerate delivery and keep both my clients and me ahead of the curve.',
      'Some of that work becomes products of my own. Some of it helps businesses replace hours of manual work with AI systems they can actually rely on.',
      'Either way, the goal stays the same: find leverage, build the thing, and make it useful.',
    ],
    meta: 'Business Informatics (M.Sc.) @ HKA · Agentic AI Research @ SAP · Karlsruhe',
  },
  contact: {
    title: "Let's talk",
    subtitle: 'Got a process that eats your time? Tell me about it.',
    name: 'Name',
    email: 'Email',
    company: 'Company (optional)',
    message: 'What process are you thinking about?',
    submit: 'Send message',
    sending: 'Sending...',
    success: "Thanks, your message is on its way. I'll get back to you soon.",
    error: 'Something went wrong. Please try again or email roman@rnltlabs.de directly.',
    note: 'Your details come straight to me, nowhere else.',
    direct: 'Prefer direct?',
    errorName: 'Please enter your name.',
    errorEmail: 'Please enter a valid email.',
    errorMessage: 'Please add a short message.',
    mailSubject: 'Inquiry via rnltlabs.de',
  },
  footer: {
    tagline: "I test in production so you don't have to.",
    imprint: 'Imprint',
  },
  seo: {
    home: {
      title: 'Agentic AI Systems for Business Workflows | RNLT Labs',
      description:
        'Custom-built agentic AI systems and AI agents that automate workflows, integrate with your tools, and deliver real business results. By Roman Reinelt.',
      robots: 'index, follow',
    },
    imprint: {
      title: 'Imprint | RNLT Labs',
      description: 'Legal notice (Impressum) for RNLT Labs, Roman Reinelt, Karlsruhe, Germany.',
      robots: 'index, follow',
    },
    cookie: {
      title: 'Cookie Settings | RNLT Labs',
      description: 'Manage your cookie and analytics preferences for rnltlabs.de.',
      robots: 'noindex, follow',
    },
  },
}

const de: typeof en = {
  nav: {
    services: 'Zusammenarbeit',
    proof: 'Proof',
    about: 'Über mich',
    contact: 'Kontakt',
  },
  hero: {
    title: ['New tech hits different', 'when you ship it.'],
    subtitle: 'Hi, ich bin Roman. Ich baue agentic AI Systeme.',
    ctaPrimary: 'Zusammenarbeiten',
    ctaSecondary: 'Meine Arbeit ansehen',
    scrollHint: 'Nach unten scrollen',
  },
  services: {
    eyebrow: 'Zusammenarbeit',
    title: 'KI, die in deinem Business wirklich etwas bringt',
    intro:
      'Egal ob du schon KI nutzt oder gerade erst anfängst: Ich baue KI da ein, wo sie deinem Business wirklich hilft.',
    cards: [
      {
        icon: '🧩',
        title: 'Rund um deinen Ablauf gebaut',
        text: 'Ich schaue mir an, wie du heute arbeitest, Schritt für Schritt, und baue genau das. Es gibt nichts Neues zu lernen und nichts, um das du dich herumbiegen musst.',
      },
      {
        icon: '🛠️',
        title: 'Für den täglichen Einsatz',
        text: 'Ordentliche Fehlerbehandlung, deine eigenen Daten, dein Branding. Etwas, das hält, wenn du dich täglich darauf verlässt.',
      },
      {
        icon: '🤝',
        title: 'Ich bau es und bleibe dran',
        text: 'Nach dem Setup halte ich es am Laufen, während sich die KI-Welt weiterdreht. Du kümmerst dich um deine Kunden, ich um das System.',
      },
    ],
    howTitle: 'So läuft es',
    steps: [
      {
        title: 'Hebel finden',
        text: 'Wir schauen, wie du arbeitest und wo KI wirklich hilft: was reinkommt, welche Entscheidungen du triffst, was rauskommt.',
      },
      {
        title: 'Bauen',
        text: 'Jeder Schritt wird Teil des Systems. Die feste Logik sitzt im Code, das Urteilsvermögen beim KI-Modell.',
      },
      {
        title: 'Härten',
        text: 'Validierung, Fehlerbehandlung und deine echten Daten, damit es in der Praxis hält und nicht nur im Demo.',
      },
      {
        title: 'Ausliefern',
        text: 'Fertige, gebrandete Ergebnisse: Dokumente, Reports, Präsentationen, automatisch erzeugt und jedes Mal gleich.',
      },
    ],
    forWhoLabel: 'Passt am besten zu',
    forWho:
      'Agenturen und Unternehmen, die komplexe Abläufe autonom und wiederholbar machen wollen, um Zeit zu sparen, Skalierung zu ermöglichen und operative Last zu reduzieren.',
    cta: 'Erzähl mir von deinem Prozess',
  },
  proof: {
    eyebrow: 'Proof',
    title: 'Meine Projekte',
    trust:
      'Ich mache meinen Master in Wirtschaftsinformatik und arbeite bei SAP im Bereich Agentic-AI Research, wo ich Multi-Agent-Systeme fürs Enterprise baue. RNLT Labs ist mein eigenes Lab, in dem ich offen baue.',
    intro: 'Projekte',
    projects: [
      {
        title: 'sorty',
        tag: 'Live',
        summary:
          'Ein KI-Dokumentenassistent, live auf iOS, Android, macOS und Windows: Post einscannen, dann den ganzen Ordner in normaler Sprache fragen. Dahinter läuft ein agentischer Loop nach dem Vorbild von Claude Code: Ein LLM in der EU (Mistral Large 4) steuert per Function Calling fünf Tools (Liste, Grep, hybride Suche, Lesen, Seite ansehen), die auf dem Gerät laufen, sodass Dokumente nie auf einem Server landen. Jede Antwort zitiert die genaue Zeile im Original, ein zweites LLM prüft sie als Judge, und eine Eval-Harness mit 400 echten Fragen hält die Fehlerquote bei 0,5 %. Ein MCP-Server bindet außerdem Claude und ChatGPT an die lokale Bibliothek an.',
        link: 'https://sortyapp.eu/',
        linkLabel: 'Ansehen',
      },
      {
        title: 'Agentic SEO Harness',
        tag: 'KI-Workflow',
        summary:
          'Ein kompletter SEO-Audit-Prozess, gebaut als KI-System, vom Briefing bis zu fertigen, gebrandeten Word-, PowerPoint- und Excel-Reports. Er läuft als Claude-Code-Harness mit eigenen Datenanbindungen und einer Reihe spezialisierter Agenten.',
        link: undefined,
        linkLabel: undefined,
      },
      {
        title: 'Athletly',
        tag: 'Open Source',
        summary:
          'Ein KI-Trainingscoach als agentic Multi-Agenten-System: Ein Agent ist einfach ein Skill + ein Modell. Fähigkeiten werden als modulare Skills deklariert, jeder als vollständiger SKILL.md-Ordner (nach dem Agent-Skills-Standard). Ein Generator-Agent spawnt einen Evaluator und verfeinert die Ergebnisse iterativ, bis eine Evaluation-Harness mit LLM-as-Judge das Resultat freigibt. Mit diesem Coach habe ich meine Halbmarathon-Zeit von 1:39 auf 1:28 gesenkt.',
        link: 'https://github.com/RomanRnlt/Athletly',
        linkLabel: 'GitHub',
        demo: 'https://athletly-web.vercel.app/plan',
        demoLabel: 'Live-Demo',
      },
      {
        title: 'Runicorn',
        tag: 'Live',
        summary:
          'Ein GPS-Art-Tool für Läufer und Radfahrer: Route zeichnen, als GPX exportieren, Lauf teilen. Live.',
        link: 'https://runicorn.io/',
        linkLabel: 'Ansehen',
      },
      {
        title: 'Massava',
        tag: 'MVP',
        summary:
          'Eine Buchungsplattform für Dienstleister: Terminplanung, Benachrichtigungen und weniger Verwaltung. React, NestJS, PostgreSQL.',
        link: undefined,
        linkLabel: undefined,
      },
    ],
  },
  about: {
    title: 'Über mich',
    paragraphs: [
      'Was mich antreibt, sind die Stellen, die die meisten übersehen: wiederkehrende Arbeit, kaputte Workflows, ineffiziente Prozesse und Chancen, die direkt vor einem liegen.',
      'Mich reizt es, neue Technologien und Trends auszuprobieren, um schnell zu erkennen, welchen Vorteil das für Kunden und für eigene Produkte haben kann.',
      'Spannend ist für mich der gesamte Prozess. Ein Problem verstehen. Das System entwerfen. Bauen. Testen. Releasen. Weiterentwickeln.',
      'Dabei werden Teile meiner Arbeit zu eigenständigen Produkten. Andere Teile hingegen helfen Unternehmen, den Alltag effizienter zu gestalten und komplexe Abläufe zu automatisieren.',
      'Am Ende bleibt es immer gleich: Hebel finden, das System bauen und etwas schaffen, das wirklich Arbeit abnimmt.',
    ],
    meta: 'Business Informatics (M.Sc.) @ HKA · Agentic AI Research @ SAP · Karlsruhe',
  },
  contact: {
    title: "Let's talk",
    subtitle: 'Du hast einen Prozess, der dir Zeit frisst? Erzähl mir davon.',
    name: 'Name',
    email: 'E-Mail',
    company: 'Unternehmen (optional)',
    message: 'An welchen Prozess denkst du?',
    submit: 'Nachricht senden',
    sending: 'Wird gesendet...',
    success: 'Danke, deine Nachricht ist raus. Ich melde mich bald.',
    error: 'Da ist etwas schiefgelaufen. Versuch es nochmal oder schreib direkt an roman@rnltlabs.de.',
    note: 'Deine Angaben gehen direkt an mich, sonst nirgendwohin.',
    direct: 'Lieber direkt?',
    errorName: 'Bitte gib deinen Namen ein.',
    errorEmail: 'Bitte gib eine gültige E-Mail ein.',
    errorMessage: 'Bitte ergänze eine kurze Nachricht.',
    mailSubject: 'Anfrage über rnltlabs.de',
  },
  footer: {
    tagline: "I test in production so you don't have to.",
    imprint: 'Impressum',
  },
  seo: {
    home: {
      title: 'Agentic-AI-Systeme für Business-Workflows | RNLT Labs',
      description:
        'Maßgeschneiderte agentic AI-Systeme und KI-Agenten, die Workflows automatisieren, sich in deine Tools integrieren und echte Ergebnisse liefern. Von Roman Reinelt.',
      robots: 'index, follow',
    },
    imprint: {
      title: 'Impressum | RNLT Labs',
      description: 'Impressum und rechtliche Angaben für RNLT Labs, Roman Reinelt, Karlsruhe.',
      robots: 'index, follow',
    },
    cookie: {
      title: 'Cookie-Einstellungen | RNLT Labs',
      description: 'Verwalte deine Cookie- und Analytics-Einstellungen für rnltlabs.de.',
      robots: 'noindex, follow',
    },
  },
}

export const translations = { en, de }
export type Translation = typeof en
