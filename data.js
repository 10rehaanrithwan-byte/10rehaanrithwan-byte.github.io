/* ============================================================================
   data.js - ALL editable content for the portfolio (English + German).
   - Every visible text is T("English", "Deutsch").
   - "REVIEW" marks wording proposed by the assistant for the owner to confirm.
   - Never add phone numbers, home address, date of birth, ID or matriculation
     numbers, transcripts or private documents to this file.
   ========================================================================== */
(function () {
  "use strict";
  const T = (en, de) => ({ en, de });

  const quickstart = {
    title: "n8n Quickstart",
    issuer: "n8n",
    type: T("Certificate of completion", "Abschlusszertifikat"),
    date: "2026-12-25",
    href: "https://learn.n8n.io/certificates/1dce37c9465b4c72bf7197a062328f60",
    link: T("View certificate", "Zertifikat ansehen")
  };

  window.PROFILE = {
    certificate: quickstart,
    name: "Rehaan Rithwan",
    updated: "2026-12-27",
    location: T("Chemnitz, Germany", "Chemnitz, Deutschland"),
    siteUrl: "https://10rehaanrithwan-byte.github.io/",

    ui: {
      skip: T("Skip to content", "Zum Inhalt springen"),
      menu: T("Menu", "Menü"),
      print: T("Print profile", "Profil drucken"),
      theme: T("Switch theme", "Design wechseln"),
      langLabel: T("Language", "Sprache"),
      home: T("Home", "Start"),
      about: T("About", "Über mich"),
      colleges: T("Education", "Studium"),
      internships: T("Internships", "Praktika"),
      work: T("Work experience", "Berufserfahrung"),
      skills: T("Skills", "Fähigkeiten"),
      goals: T("Goals", "Ziele"),
      bucket: T("Bucket list", "Bucket List"),
      bucketTitle: T("Bucket list 2027", "Bucket List 2027"),
      contact: T("Contact", "Kontakt"),
      viewAll: T("Open full page", "Ganze Seite öffnen"),
      backHome: T("Back to home", "Zurück zur Startseite"),
      cta2: T("Get in touch", "Kontakt aufnehmen"),
      principlesTitle: T("Professional principles", "Berufliche Grundsätze"),
      personalityTitle: T("Personality", "Persönlichkeit"),
      journeyTitle: T("Academic journey", "Akademischer Weg"),
      gradesTitle: T("Academic achievements", "Akademische Leistungen"),
      gradesNote: T("Selected module grades only, not my complete academic record. German scale: 1.0 is the best grade.", "Nur ausgewählte Modulnoten, nicht mein vollständiger Notenspiegel. Deutsche Skala: 1,0 ist die beste Note."),
      experienceTitle: T("Education and experience", "Studium und Erfahrung"),
      skillsTitle: T("Technical skills", "Technische Fähigkeiten"),
      skillsHint: T("Choose a category, then select a skill to see where it connects to my work or studies.", "Kategorie wählen, dann eine Fähigkeit auswählen, um den Bezug zu Arbeit oder Studium zu sehen."),
      all: T("All", "Alle"),
      projectsAll: T("Projects and thesis", "Projekte und Masterarbeit"),
      projectsTitle: T("Bachelor's capstone and master's thesis", "Bachelor-Abschlussprojekt und Masterarbeit"),
      directionTitle: T("Career direction and future goals", "Berufliche Richtung und Zukunftsziele"),
      shortTerm: T("Short-term goal", "Kurzfristiges Ziel"),
      mediumTerm: T("Medium-term goal", "Mittelfristiges Ziel"),
      longTerm: T("Long-term goal", "Langfristiges Ziel"),
      ventureTitle: T("Personal goals and venture", "Persönliche Ziele und Vorhaben"),
      languagesTitle: T("Languages", "Sprachen"),
      certifications: T("Certifications", "Zertifikate"),
      contactTitle: T("Contact", "Kontakt"),
      contactNote: T("No contact form and no tracking. Reach me by email, phone or LinkedIn.", "Kein Kontaktformular und kein Tracking. Sie erreichen mich per E-Mail, Telefon oder LinkedIn."),
      emailLabel: T("Email", "E-Mail"),
      bucketIntro: T("Plans for 2027. Tick items off; your ticks are stored only in your own browser.", "Pläne für 2027. Punkte können abgehakt werden; die Häkchen bleiben nur in Ihrem eigenen Browser."),
      bucketDone: T("done", "erledigt"),
      status: T("Status", "Status"),
      period: T("Period", "Zeitraum"),
      footer: T("No analytics, no cookies, no forms.", "Keine Analyse, keine Cookies, keine Formulare."),
      updatedLabel: T("Last updated", "Zuletzt aktualisiert"),
      cefr: T("CEFR level", "GER-Niveau"),
      native: T("Native", "Muttersprache"),
      source: T("Source", "Quelle"),
      example: T("Example from my background", "Beispiel aus meinem Werdegang"),
      explore: T("View details", "Details ansehen"),
      flowTitle: T("How I think about processes", "Wie ich über Prozesse denke"),
      flowHint: T("Select a step.", "Schritt auswählen."),
      printName: T("Profile", "Profil"),
      eduShort: T("Education", "Ausbildung"),
      workShort: T("Experience", "Erfahrung")
    },

    pages: {
      home: {
        title: T("Rehaan Rithwan | Management and IT, Automation, Business Processes", "Rehaan Rithwan | Management und IT, Automatisierung, Geschäftsprozesse"),
        desc: T("Portfolio of Rehaan Rithwan: M.Sc. Management and Information Technology student in Chemnitz with a background in IT administration, Python automation and business process management.", "Portfolio von Rehaan Rithwan: Masterstudent Management und Informationstechnologie in Chemnitz mit Erfahrung in IT-Administration, Python-Automatisierung und Geschäftsprozessmanagement.")
      },
      education: {
        title: T("Education | Rehaan Rithwan", "Hochschulen und Studium | Rehaan Rithwan"),
        desc: T("WHZ Zwickau, IBSU Tbilisi (in progress) and Chitkara University: the academic path of Rehaan Rithwan.", "WHZ Zwickau, IBSU Tiflis (laufend) und Chitkara University: der akademische Weg von Rehaan Rithwan.")
      },
      internships: {
        title: T("Internships | Rehaan Rithwan", "Praktika | Rehaan Rithwan"),
        desc: T("Internship experience of Rehaan Rithwan in digital marketing and AI tool evaluation.", "Praktikumserfahrung von Rehaan Rithwan in digitalem Marketing und der Bewertung von KI-Werkzeugen.")
      },
      work: {
        title: T("Work experience | Rehaan Rithwan", "Berufserfahrung | Rehaan Rithwan"),
        desc: T("IT administration, Python automation and server management: professional experience of Rehaan Rithwan.", "IT-Administration, Python-Automatisierung und Serverbetrieb: Berufserfahrung von Rehaan Rithwan.")
      },
      bucket: {
        title: T("Bucket list 2027 | Rehaan Rithwan", "Bucket List 2027 | Rehaan Rithwan"),
        desc: T("Goals and plans of Rehaan Rithwan for 2027: studies, thesis, exchange semester, work and personal projects.", "Ziele und Pläne von Rehaan Rithwan für 2027: Studium, Masterarbeit, Austauschsemester, Beruf und persönliche Projekte.")
      }
    },

    hero: {
      kicker: T("Open to working student positions in Germany", "Offen für Werkstudentenstellen in Deutschland"),
      headline: T("IT operations, automation and business process management", "IT-Betrieb, Automatisierung und Geschäftsprozessmanagement"),
      intro: T("Master's student and former IT administrator. I connect practical IT operations with business process management, automation and AI.", "Masterstudent und ehemaliger IT-Administrator. Ich verbinde praktischen IT-Betrieb mit Geschäftsprozessmanagement, Automatisierung und KI."),
      typed: [
        T("IT operations", "IT-Betrieb"),
        T("Python automation", "Python-Automatisierung"),
        T("Business process management", "Geschäftsprozessmanagement"),
        T("Process mining and AI", "Process Mining und KI")
      ]
    },

    about: {
      paragraphs: [
        T("I am a master's student in Management and Information Technology at Westsächsische Hochschule Zwickau and live in Chemnitz. Before my master's degree I worked as an IT administrator in India, where I automated recurring tasks with Python and administered Linux and Windows servers.",
          "Ich studiere Management und Informationstechnologie (M.Sc.) an der Westsächsischen Hochschule Zwickau und lebe in Chemnitz. Vor dem Master arbeitete ich als IT-Administrator in Indien, wo ich wiederkehrende Aufgaben mit Python automatisierte und Linux- und Windows-Server betreute."),
        T("Today I connect that practical background with business process management, process mining and AI-supported automation. I am looking for a working student position or internship in IT operations, automation or process management in Chemnitz, Dresden, Leipzig or remote.",
          "Heute verbinde ich diesen praktischen Hintergrund mit Geschäftsprozessmanagement, Process Mining und KI-gestützter Automatisierung. Ich suche eine Werkstudentenstelle oder ein Praktikum im IT-Betrieb, in der Automatisierung oder im Prozessmanagement in Chemnitz, Dresden, Leipzig oder remote.")
      ],
      /* REVIEW: proposed personality description - confirm or edit */
      personality: [
        { title: T("Precise", "Präzise"), text: T("I check details and prefer clear, concrete wording.", "Ich prüfe Details und bevorzuge klare, konkrete Formulierungen.") },
        { title: T("Direct", "Direkt"), text: T("I like short, honest communication and clear priorities.", "Ich schätze kurze, ehrliche Kommunikation und klare Prioritäten.") },
        { title: T("Systematic", "Systematisch"), text: T("I break problems into steps and look for what can be made repeatable.", "Ich zerlege Probleme in Schritte und suche nach dem, was sich wiederholbar machen lässt.") },
        { title: T("Curious about systems", "Neugierig auf Systeme"), text: T("I want to understand how technology, processes and people fit together.", "Ich möchte verstehen, wie Technik, Prozesse und Menschen zusammenwirken.") },
        { title: T("Service-minded", "Hilfsbereit"), text: T("I am interested in volunteering and in work that benefits others.", "Ich interessiere mich für ehrenamtliches Engagement und für Arbeit, die anderen nützt.") }
      ]
    },

    quotes: [
      { id: "q1",
        text: T("What stands in the way becomes the way.", "Was im Weg steht, wird zum Weg."),
        author: "Marcus Aurelius", work: T("Meditations 5.20", "Selbstbetrachtungen 5.20"),
        note: T("Paraphrase of the passage, not a literal translation.", "Sinngemäße Wiedergabe der Stelle, keine wörtliche Übersetzung."),
        example: T("Studying in Germany means working in a second language. I keep improving my German: I am certified at level A2 and preparing for B1.", "Ein Studium in Deutschland bedeutet, in einer Fremdsprache zu arbeiten. Ich verbessere mein Deutsch laufend: Ich habe ein A2-Zertifikat und bereite mich auf B1 vor.") },
      { id: "q2",
        text: T("Waste no more time arguing about what a good man should be. Be one.", "Verschwende keine Zeit mehr mit Streit darüber, wie ein guter Mensch sein soll. Sei es."),
        author: "Marcus Aurelius", work: T("Meditations 10.16", "Selbstbetrachtungen 10.16"),
        note: T("Common English rendering of the passage.", "Gängige englische Fassung der Stelle; deutsche Fassung: eigene Übersetzung."),
        example: T("In IT administration I focused on doing recurring work reliably: Python scripts for access control, backups and error logging.", "In der IT-Administration kam es mir darauf an, wiederkehrende Arbeit zuverlässig zu erledigen: Python-Skripte für Zugriffskontrolle, Backups und Fehlerprotokollierung.") },
      { id: "q3",
        text: T("It is not that we have a short time to live, but that we waste a lot of it.", "Nicht dass wir wenig Zeit hätten, ist das Problem, sondern dass wir viel davon verschwenden."),
        author: "Seneca", work: T("On the Shortness of Life 1.3", "Von der Kürze des Lebens 1.3"),
        note: T("Common English translation of the passage.", "Gängige englische Übersetzung der Stelle; deutsche Fassung: eigene Übersetzung."),
        example: T("Automation was my answer to wasted time: I estimate that my scripts reduced administrative effort by about 30% (personal estimate).", "Automatisierung war meine Antwort auf verschwendete Zeit: Ich schätze, dass meine Skripte den Verwaltungsaufwand um etwa 30 % senkten (persönliche Schätzung).") }
    ],

    principles: [
      { title: T("Discipline", "Disziplin"), text: T("I value repeatable work. In my IT administration role I scripted recurring tasks such as access control, backups and error logging in Python.", "Ich schätze wiederholbare Arbeit. In meiner Rolle als IT-Administrator habe ich wiederkehrende Aufgaben wie Zugriffskontrolle, Backups und Fehlerprotokollierung mit Python automatisiert.") },
      { title: T("Clarity", "Klarheit"), text: T("I want processes to be understandable. My master's thesis focuses on business process model patterns.", "Ich möchte, dass Prozesse verständlich sind. Meine Masterarbeit beschäftigt sich mit Mustern in Geschäftsprozessmodellen.") },
      { title: T("Service", "Service"), text: T("I want technology to take routine effort off people. My automation work aimed at reducing administrative effort.", "Technik soll Menschen Routinearbeit abnehmen. Meine Automatisierungsarbeit zielte darauf, den Verwaltungsaufwand zu senken.") },
      { title: T("Steady improvement", "Stetige Verbesserung"), text: T("I keep building on what I know: from IT administration to a master's degree in management and IT, including a partner semester at IBSU. I also continue to study German.", "Ich baue laufend auf meinem Wissen auf: von der IT-Administration zum Master in Management und IT, mit einem Partnersemester an der IBSU. Außerdem lerne ich weiterhin Deutsch.") }
    ],

    education: [
      { id: "whz", kind: "college",
        period: T("Sep 2025 - Sep 2027 (expected)", "Sep 2025 - Sep 2027 (voraussichtlich)"),
        title: T("M.Sc. Management and Information Technology", "M.Sc. Management und Informationstechnologie"),
        org: T("Westsächsische Hochschule Zwickau (WHZ), Germany", "Westsächsische Hochschule Zwickau (WHZ)"),
        status: T("In progress", "Laufend"),
        points: [
          T("45 ECTS completed as of 3 December 2026.", "45 ECTS abgeschlossen (Stand 3. Dezember 2026)."),
          T("Double-degree programme with a partner semester in Georgia.", "Doppelabschluss-Programm mit einem Partnersemester in Georgien."),
          T("Master's thesis in progress, supervised by Prof. Ralf Laue.", "Masterarbeit in Arbeit, betreut von Prof. Ralf Laue.")
        ] },
      { id: "ibsu", kind: "college",
        period: T("Oct 2026 - Feb 2027", "Okt 2026 - Feb 2027"),
        title: T("Partner semester (double-degree programme)", "Partnersemester (Doppelabschluss-Programm)"),
        org: T("International Black Sea University (IBSU), Tbilisi, Georgia", "International Black Sea University (IBSU), Tiflis, Georgien"),
        status: T("In progress", "Laufend"),
        points: [
          T("My partner semester runs from October 2026 to February 2027.", "Mein Partnersemester läuft von Oktober 2026 bis Februar 2027."),
          T("Part of the double-degree programme with WHZ.", "Teil des Doppelabschluss-Programms mit der WHZ.")
        ] },
      { id: "chitkara", kind: "college",
        period: T("2019 - 2023", "2019 - 2023"),
        title: T("B.Tech. Information Technology", "B.Tech. Informationstechnologie"),
        org: T("Chitkara University, India", "Chitkara University, Indien"),
        status: T("Completed", "Abgeschlossen"),
        points: [
          T("Capstone project: IT infrastructure automation using Python, virtual servers, MySQL and PostgreSQL.", "Abschlussprojekt: Automatisierung von IT-Infrastruktur mit Python, virtuellen Servern, MySQL und PostgreSQL.")
        ] }
    ],

    grades: [
      { module: T("Change Management", "Change Management"), grade: "1.3" },
      { module: T("Business Information Systems", "Betriebliche Informationssysteme"), grade: "2.0" },
      { module: T("Risk Management", "Risikomanagement"), grade: "2.0" },
      { module: T("Applied Programming", "Angewandte Programmierung"), grade: "2.3" },
      { module: T("Language and Research", "Sprache und Forschung"), grade: "2.3" }
    ],

    timeline: [
      { when: "2019", title: T("Start of B.Tech. Information Technology", "Beginn B.Tech. Informationstechnologie"), org: "Chitkara University", kind: "college", state: "done" },
      { when: "2023", title: T("B.Tech. completed, capstone on infrastructure automation", "B.Tech. abgeschlossen, Abschlussprojekt zur Infrastruktur-Automatisierung"), org: "Chitkara University", kind: "college", state: "done" },
      { when: T("Aug 2023 - Dec 2024", "Aug 2023 - Dez 2024"), title: T("IT Administrator", "IT-Administrator"), org: "Health & Happiness, Gurugram", kind: "work", state: "done", link: "work.html" },
      { when: "Sep 2025", title: T("Start of M.Sc. Management and Information Technology", "Beginn M.Sc. Management und Informationstechnologie"), org: "WHZ Zwickau", kind: "college", state: "done", link: "education.html" },
      { when: T("Oct 2026 - Feb 2027", "Okt 2026 - Feb 2027"), title: T("Partner semester (in progress)", "Partnersemester (laufend)"), org: T("IBSU Tbilisi", "IBSU Tiflis"), kind: "college", state: "current", link: "education.html" },
      { when: T("Dec 2026", "Dez 2026"), title: T("45 ECTS completed", "45 ECTS abgeschlossen"), org: "WHZ Zwickau", kind: "college", state: "done" },
      { when: "2026 - 2027", title: T("Master's thesis (in progress)", "Masterarbeit (laufend)"), org: "WHZ Zwickau", kind: "college", state: "current" },
      { when: "Sep 2027", title: T("Expected completion of the master's degree", "Voraussichtlicher Masterabschluss"), org: "WHZ Zwickau", kind: "college", state: "planned" }
    ],

    internships: [
      { id: "gs", period: T("Aug 2022 - Aug 2023", "Aug 2022 - Aug 2023"),
        title: T("Digital Marketing Intern", "Praktikant Digitales Marketing"),
        org: T("GS Auto International, Ludhiana, India", "GS Auto International, Ludhiana, Indien"),
        points: [
          T("Carried out market analyses.", "Marktanalysen durchgeführt."),
          T("Assessed AI applications such as chatbots and predictive analytics by reach and cost-effectiveness.", "KI-Anwendungen wie Chatbots und Predictive Analytics nach Reichweite und Wirtschaftlichkeit bewertet."),
          T("Presented the results and recommendations to management.", "Ergebnisse und Handlungsempfehlungen der Geschäftsführung vorgestellt.")
        ],
        relevance: T("This was my first practical contact with AI tools in a business setting; it informs my interest in AI-supported automation.", "Das war mein erster praktischer Kontakt mit KI-Werkzeugen im Geschäftsumfeld; er prägt mein Interesse an KI-gestützter Automatisierung.") }
    ],

    work: [
      { id: "hh", period: T("Aug 2023 - Dec 2024", "Aug 2023 - Dez 2024"),
        title: T("IT Administrator", "IT-Administrator"),
        org: T("Health & Happiness, Gurugram, India", "Health & Happiness, Gurugram, Indien"),
        points: [
          T("Wrote Python scripts for access rights, backups and error logs and introduced them in daily operations.", "Python-Skripte für Zugriffsrechte, Datensicherungen und Fehlerprotokolle entwickelt und im laufenden Betrieb eingeführt."),
          T("Administered Linux and Windows servers and SQL databases.", "Linux- und Windows-Server sowie SQL-Datenbanken betreut."),
          T("Built internal admin interfaces with HTML and CSS.", "Interne Verwaltungsoberflächen mit HTML und CSS erstellt."),
          T("Connected external services through REST APIs.", "Externe Dienste über REST-APIs angebunden.")
        ],
        outcome: T("Approximately 30% reduction in administrative effort (my personal estimate).", "Etwa 30 % weniger Verwaltungsaufwand (meine persönliche Schätzung).") }
    ],

    skills: [
      { cat: "programming", label: T("Programming", "Programmierung"), items: [
        { name: "Python", use: T("Access-control, backup and error-logging scripts as IT Administrator; Bachelor's capstone; module Applied Programming (2.3).", "Skripte für Zugriffskontrolle, Backups und Fehlerprotokollierung als IT-Administrator; Bachelor-Abschlussprojekt; Modul Angewandte Programmierung (2,3).") },
        { name: "SQL", use: T("SQL database management as IT Administrator; MySQL and PostgreSQL in the Bachelor's capstone.", "Verwaltung von SQL-Datenbanken als IT-Administrator; MySQL und PostgreSQL im Bachelor-Abschlussprojekt.") },
        { name: "JavaScript", use: T("Interactive demos on this site, including the ticket triage lab and Operations Lab.", "Interaktive Demos auf dieser Website, darunter Ticket-Triage und Operations Lab.") },
        { name: "Java" },
        { name: "HTML/CSS", use: T("Internal admin interfaces as IT Administrator; this portfolio.", "Interne Verwaltungsoberflächen als IT-Administrator; dieses Portfolio.") },
        { name: "VBA" }
      ] },
      { cat: "databases", label: T("Databases", "Datenbanken"), items: [
        { name: "MySQL", use: T("Used in the Bachelor's capstone on infrastructure automation.", "Eingesetzt im Bachelor-Abschlussprojekt zur Infrastruktur-Automatisierung.") },
        { name: "PostgreSQL", use: T("Used in the Bachelor's capstone on infrastructure automation.", "Eingesetzt im Bachelor-Abschlussprojekt zur Infrastruktur-Automatisierung.") },
        { name: "MongoDB" }
      ] },
      { cat: "infrastructure", label: T("Infrastructure", "Infrastruktur"), items: [
        { name: "Linux", use: T("Server administration as IT Administrator.", "Serveradministration als IT-Administrator.") },
        { name: "Ubuntu", use: T("Linux distribution; see Work experience for my server administration.", "Linux-Distribution; zur Serveradministration siehe Berufserfahrung.") },
        { name: "CentOS", use: T("Linux distribution; see Work experience for my server administration.", "Linux-Distribution; zur Serveradministration siehe Berufserfahrung.") },
        { name: "Windows Server", use: T("Server administration as IT Administrator.", "Serveradministration als IT-Administrator.") }
      ] },
      { cat: "tools", label: T("Tools and methods", "Werkzeuge und Methoden"), items: [
        { name: "Git", use: T("Version control for this portfolio on GitHub.", "Versionsverwaltung dieses Portfolios auf GitHub.") },
        { name: "REST APIs", use: T("Connected external services as IT Administrator.", "Anbindung externer Dienste als IT-Administrator.") },
        { name: "KNIME", use: T("Airbnb market dashboard.", "Airbnb-Marktdashboard.") },
        { name: "pandas", use: T("Data cleaning in the One Health course project.", "Datenbereinigung im One-Health-Kursprojekt.") },
        { name: "BPMN", use: T("Process modelling notation central to my master's studies and thesis topic.", "Prozessmodellierungs-Notation, zentral für Studium und Thema der Masterarbeit.") }
      ] },
      { cat: "academic", label: T("Academic and management interests", "Akademische und Management-Interessen"), items: [
        { name: T("Business process management", "Geschäftsprozessmanagement"), use: T("Master's studies and thesis topic (BPM pattern collection).", "Masterstudium und Thema der Masterarbeit (BPM-Mustersammlung).") },
        { name: T("Change management", "Change Management"), use: T("Module grade 1.3.", "Modulnote 1,3.") },
        { name: T("Risk management", "Risikomanagement"), use: T("Module grade 2.0.", "Modulnote 2,0.") },
        { name: T("Business information systems", "Betriebliche Informationssysteme"), use: T("Module grade 2.0.", "Modulnote 2,0.") },
        { name: "Process mining", use: T("Process mining demo on this site; area of interest and future direction.", "Process-Mining-Demo auf dieser Website; Interessengebiet und künftige Richtung.") },
        { name: T("Artificial intelligence and automation", "Künstliche Intelligenz und Automatisierung"), use: T("Evaluated AI tools during my internship; automation experience from IT administration.", "KI-Werkzeuge im Praktikum bewertet; Automatisierungserfahrung aus der IT-Administration.") }
      ] }
    ],

    flow: [
      { name: T("Observe", "Beobachten"), text: T("Understand how work really flows: process discovery and, later, process mining.", "Verstehen, wie Arbeit wirklich fließt: Prozessentdeckung und später Process Mining.") },
      { name: T("Model", "Modellieren"), text: T("Describe the process clearly with BPMN and reusable process patterns.", "Den Prozess mit BPMN und wiederverwendbaren Prozessmustern klar beschreiben.") },
      { name: T("Automate", "Automatisieren"), text: T("Remove repeatable manual steps with Python and workflows, and with AI where it helps.", "Wiederholbare manuelle Schritte mit Python und Workflows entfernen, und mit KI, wo sie hilft.") },
      { name: T("Improve", "Verbessern"), text: T("Measure, review and refine, including the change management side.", "Messen, prüfen und verfeinern, einschließlich der Change-Management-Seite.") }
    ],

    projects: {
      demos: [
        { title: T("Operations Lab", "Operations Lab"), meta: "Python, SQLite, JavaScript", href: "demos/",
          text: T("A service desk dashboard that shows which support team misses its response targets. It uses synthetic tickets, and the analysis can be reproduced in Python and SQL.", "Ein Service-Desk-Dashboard, das zeigt, welches Support-Team seine Reaktionszeiten verfehlt. Es nutzt synthetische Tickets; die Analyse lässt sich mit Python und SQL nachvollziehen."),
          link: T("Open the dashboard", "Dashboard öffnen (Englisch)") },
        { title: T("Ticket triage lab", "Ticket-Triage"), meta: "JavaScript", href: "triage.html",
          text: T("An interactive simulator that sets the priority and the responsible team for an IT ticket, with the full decision table visible.", "Ein interaktiver Simulator, der Priorität und zuständiges Team für ein IT-Ticket bestimmt, mit vollständig sichtbarer Entscheidungstabelle."),
          link: T("Try the simulator", "Simulator testen (Englisch)") },
        { title: T("IT inventory reconciliation", "IT-Inventur"), meta: "Python, CSV, JavaScript", href: "demos/inventory.html",
          text: T("Compares a device inventory with a scan and flags devices that changed teams. Unclear cases are blocked, and other changes need manual approval. Uses fictional data.", "Vergleicht einen Gerätebestand mit einem Scan und markiert Geräte, die das Team gewechselt haben. Unklare Fälle werden gesperrt, andere Änderungen brauchen eine manuelle Freigabe. Alle Daten sind fiktiv."),
          link: T("Open the demo (German)", "Demo öffnen") },
        { title: T("Process mining demo", "Process-Mining-Demo"), meta: "Python, JavaScript", href: "demos/process.html",
          text: T("Finds where IT requests wait the longest, using a synthetic event log, and simulates how faster assignment would shorten the wait.", "Zeigt anhand eines synthetischen Ereignisprotokolls, wo IT-Anfragen am längsten warten, und simuliert, wie eine schnellere Zuweisung die Wartezeit verkürzt."),
          link: T("Open the simulation (German)", "Simulation öffnen") },
        { title: T("IT restock planner", "IT-Nachschubplanung"), meta: "Python, JavaScript", href: "demos/restock.html",
          text: T("Calculates how many packs of IT equipment to order when a supplier is late, and flags items that could run out before the delivery arrives. Purchasing approves every order. Uses fictional data.", "Berechnet, wie viele Packungen IT-Zubehör bei einem Lieferverzug nötig sind, und markiert Artikel, die vor der Lieferung ausgehen könnten. Der Einkauf gibt jede Bestellung frei. Alle Daten sind fiktiv."),
          link: T("Open the planner", "Planer öffnen") },
        { title: T("One Health early warning system: data pre-processing", "One-Health-Frühwarnsystem: Datenaufbereitung"), meta: "Python, pandas · IBSU", href: "https://www.linkedin.com/in/rehaan-rithwan/details/projects/",
          text: T("Course project in Artificial Intelligence Applications. I checked a 2013 household survey from Mambwe District, Zambia, for data-quality errors and built a reproducible cleaning script with an issue log.", "Kursprojekt im Fach Artificial Intelligence Applications. Ich habe eine Haushaltsbefragung von 2013 aus dem Distrikt Mambwe in Sambia auf Datenfehler geprüft und ein reproduzierbares Bereinigungsskript mit Fehlerprotokoll erstellt."),
          link: T("Details on LinkedIn", "Details auf LinkedIn") },
        { title: T("Airbnb market dashboard", "Airbnb-Marktdashboard"), meta: "KNIME", href: "https://www.linkedin.com/in/rehaan-rithwan/details/projects/",
          text: T("An interactive dashboard for short-term rentals in the Big Bear and Joshua Tree area of California. It compares revenue, occupancy, nightly rates, property prices and amenities.", "Ein interaktives Dashboard für Kurzzeitvermietungen in der Region Big Bear und Joshua Tree in Kalifornien. Es vergleicht Umsatz, Auslastung, Übernachtungspreise, Immobilienpreise und Ausstattung."),
          link: T("Details on LinkedIn", "Details auf LinkedIn") },
        { title: T("AI tools and leadership in remote teams", "KI-Tools und Führung in Remote-Teams"), meta: T("Desk research · IBSU", "Literaturrecherche · IBSU"), href: "https://www.linkedin.com/in/rehaan-rithwan/details/projects/",
          text: T("Group project for the Leadership Strategies course. I led the question of which team leadership functions AI tools take over or support in remote teams, based on Hill's Team Leadership Model.", "Gruppenprojekt im Kurs Leadership Strategies. Ich habe die Frage bearbeitet, welche Führungsaufgaben KI-Tools in Remote-Teams übernehmen oder unterstützen, auf Grundlage von Hills Team Leadership Model."),
          link: T("Details on LinkedIn", "Details auf LinkedIn") },
        { title: T("n8n workflow automation", "n8n-Workflow-Automatisierung"), meta: "n8n, REST API, JavaScript", href: quickstart.href,
          text: T("Hands-on exercises from the n8n Quickstart course (n8n Academy). Workflows that fetch sales data from an API, merge and filter it, create CSV reports, send Discord notifications and report errors, plus an AI agent that looks up customer and order data. Built with AI assistance, using demo data.", "Praktische Übungen aus dem Kurs n8n Quickstart (n8n Academy). Workflows, die Verkaufsdaten per API abrufen, zusammenführen und filtern, CSV-Berichte erstellen, Discord-Benachrichtigungen senden und Fehler melden, dazu ein KI-Agent, der Kunden- und Bestelldaten nachschlägt. Mit KI-Unterstützung und Demodaten umgesetzt."),
          link: quickstart.link },
        { title: T("This portfolio website", "Diese Portfolio-Website"), meta: "HTML, CSS, JavaScript", href: "https://github.com/10rehaanrithwan-byte/10rehaanrithwan-byte.github.io",
          text: T("A bilingual website built without frameworks, analytics or cookies, and hosted on GitHub Pages.", "Eine zweisprachige Website ohne Frameworks, Analyse-Tools oder Cookies, gehostet auf GitHub Pages."),
          link: T("View the source", "Quellcode ansehen") }
      ],
      capstone: {
        title: T("Bachelor's capstone", "Bachelor-Abschlussprojekt"),
        meta: T("Chitkara University, B.Tech. Information Technology, 2019 - 2023", "Chitkara University, B.Tech. Informationstechnologie, 2019 - 2023"),
        text: T("IT infrastructure automation using Python, virtual servers, MySQL and PostgreSQL.", "Automatisierung von IT-Infrastruktur mit Python, virtuellen Servern, MySQL und PostgreSQL.")
      },
      thesis: {
        title: T("Master's thesis (in progress)", "Masterarbeit (laufend)"),
        meta: T("WHZ Zwickau, supervisor Prof. Ralf Laue", "WHZ Zwickau, Betreuer Prof. Ralf Laue"),
        text: T("I find and review new business process model patterns to extend the collection at bpmpatterns.org. There are no research results or publications yet. I also share a “Pattern of the Week” on LinkedIn.", "Ich suche und prüfe neue Muster für Geschäftsprozessmodelle, um die Sammlung auf bpmpatterns.org zu erweitern. Es gibt noch keine Forschungsergebnisse oder Veröffentlichungen. Auf LinkedIn teile ich außerdem ein „Pattern of the Week“."),
        url: "https://bpmpatterns.org/",
        link: T("Visit bpmpatterns.org", "bpmpatterns.org besuchen")
      }
    },

    direction: {
      statement: T("Explore the intersection of business process management, process mining, automation and artificial intelligence.", "Die Schnittstelle von Geschäftsprozessmanagement, Process Mining, Automatisierung und künstlicher Intelligenz erkunden."),
      shortTerm: T("Secure a working student position in IT operations, automation or process management in Germany.", "Eine Werkstudentenstelle im IT-Betrieb, in der Automatisierung oder im Prozessmanagement in Deutschland finden."),
      mediumTerm: T("Complete my master's degree and move into a full-time role in process automation or IT operations in Germany, where I map how work is done and automate the repetitive parts.", "Mein Masterstudium abschließen und in Deutschland eine Vollzeitstelle in der Prozessautomatisierung oder im IT-Betrieb antreten, in der ich Abläufe aufnehme und wiederkehrende Schritte automatisiere."),
      longTerm: T("Take responsibility for process and automation projects, from the first process model to daily use, and build technology that takes routine work off people.", "Verantwortung für Prozess- und Automatisierungsprojekte übernehmen, vom ersten Prozessmodell bis zum täglichen Einsatz, und Technik entwickeln, die Menschen Routinearbeit abnimmt."),
      /* Roadmap labels shown above and below each goal */
      when: {
        shortTerm: T("Now", "Jetzt"),
        mediumTerm: T("After my degree, from late 2027", "Nach dem Abschluss, ab Ende 2027"),
        longTerm: T("In five years and beyond", "In fünf Jahren und darüber hinaus")
      },
      focus: {
        shortTerm: [T("IT operations", "IT-Betrieb"), T("Automation", "Automatisierung"), T("Process management", "Prozessmanagement")],
        mediumTerm: ["Python", "BPMN", "Process Mining"],
        longTerm: [T("Project responsibility", "Projektverantwortung"), T("Applied AI", "Angewandte KI")]
      }
    },

    /* REVIEW: venture wording is deliberately general; confirm before sharing widely */
    venture: [
      { title: T("Technology company (in formation)", "Technologieunternehmen (in Gründung)"),
        text: T("I am working on founding a company in Chemnitz together with partners. Details will follow once the formation is complete.", "Ich arbeite mit Partnern an der Gründung eines Unternehmens in Chemnitz. Details folgen nach Abschluss der Gründung."),
        status: T("In progress", "In Arbeit") },
      { title: T("Apple orchard in India", "Apfelplantage in Indien"),
        text: T("An agricultural project in early planning: choosing suitable varieties and rootstocks for the site and exploring planting material from Europe.", "Ein landwirtschaftliches Projekt in früher Planung: Auswahl geeigneter Sorten und Unterlagen für den Standort und Prüfung von Pflanzmaterial aus Europa."),
        status: T("Early planning", "Frühe Planung") },
      { title: T("Volunteering", "Ehrenamt"),
        text: T("I want to contribute to society through volunteer work alongside my studies and career.", "Ich möchte neben Studium und Beruf durch ehrenamtliche Arbeit zur Gesellschaft beitragen."),
        status: T("Interest", "Interesse") }
    ],

    /* REVIEW: proposed list, confirm and extend. */
    bucket: [
      { id: "b1", text: T("Sign a working student contract in IT operations, automation or process management.", "Einen Werkstudentenvertrag im IT-Betrieb, in der Automatisierung oder im Prozessmanagement unterschreiben."), status: T("Active search", "Aktive Suche") },
      { id: "b2", text: T("Complete the partner semester at IBSU in Tbilisi (October 2026 - February 2027).", "Das Partnersemester an der IBSU in Tiflis abschließen (Oktober 2026 - Februar 2027)."), status: T("In progress", "Laufend") },
      { id: "b3", text: T("Make solid progress on the master's thesis on the BPM pattern collection.", "Mit der Masterarbeit zur BPM-Mustersammlung gut vorankommen."), status: T("In progress", "Laufend") },
      { id: "b4", text: T("Reach level B1 in German.", "In Deutsch das Niveau B1 erreichen."), status: T("Ongoing", "Laufend") },
      { id: "b5", text: T("Build and publish one small IT automation or monitoring project on GitHub.", "Ein kleines IT-Automatisierungs- oder Monitoring-Projekt auf GitHub aufbauen und veröffentlichen."), status: T("Done", "Erledigt") },
      { id: "b6", text: T("Complete the formation of my company in Chemnitz.", "Die Gründung meines Unternehmens in Chemnitz abschließen."), status: T("In progress", "In Arbeit") },
      { id: "b7", text: T("Volunteer with a non-profit organisation, ideally using my IT and data skills.", "Mich ehrenamtlich in einer gemeinnützigen Organisation engagieren, am liebsten mit meinen IT- und Datenkenntnissen."), status: T("Interest", "Interesse") },
      { id: "b8", text: T("Settle the planting plan for the apple orchard in India: variety, rootstock and supplier.", "Den Pflanzplan für die Apfelplantage in Indien festlegen: Sorte, Unterlage und Lieferant."), status: T("Early planning", "Frühe Planung") }
    ],

    languages: [
      { name: T("English", "Englisch"), level: "C1" },
      { name: T("German", "Deutsch"), level: "A2" },
      { name: T("Hindi", "Hindi"), level: "native" }
    ],

    contact: {
      linkedin: "https://www.linkedin.com/in/rehaan-rithwan/",
      github: "https://github.com/10rehaanrithwan-byte",
      email: "rehaan.rithwan.p38@whz.de",
      phone: "+49 179 1692749",
      location: T("Chemnitz, Germany", "Chemnitz, Deutschland")
    }
  };
})();
