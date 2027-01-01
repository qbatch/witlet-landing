// German (Deutsch) words for the guide pages. The keys match en.js.
export default {
  code: 'de',
  name: 'Deutsch',
  tag: 'de',
  store: 'de',

  units: {
    gb: '{n} GB',
    mb: '{n} MB',
    billion: '{n} Mrd.',
    tokens: '{n} Tokens',
    bits: '{n} Bit',
  },

  fit: {
    excellent: 'Passt hervorragend',
    good: 'Passt gut',
    poor: 'Passt schlecht',
    wontRun: 'Läuft nicht',
  },

  style: { A: 'Schnell und leicht', B: 'Ausgewogen', C: 'Am gründlichsten' },

  chrome: {
    skipLink: 'Zum Inhalt springen',
    homeLabel: 'Witlet-Startseite',
    home: 'Startseite',
    guides: 'Anleitungen',
    privacy: 'Datenschutz',
    support: 'Support',
    privacyPolicy: 'Datenschutzrichtlinie',
    terms: 'Nutzungsbedingungen',
    englishOnly: 'auf Englisch',
    cta: 'App laden',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    mainNav: 'Hauptnavigation',
    breadcrumbs: 'Du bist hier',
    languages: 'Diese Seite in anderen Sprachen',
    tagline: 'Private KI für den Mac, den du schon hast.',
    trademark: 'Mac, macOS, iPhone und iPad sind Marken von Apple Inc.',
    factsTitle: 'Die Fakten',
    howTitle: 'So geht es in Witlet',
    faqTitle: 'Fragen und Antworten',
    relatedTitle: 'Verwandte Anleitungen',
    allGuides: 'Alle Anleitungen',
    checked: 'Fakten am {date} mit dem Witlet-Katalog abgeglichen.',
    getTitle: 'Witlet laden',
    getText:
      'Kostenloser Download im App Store. Benötigt einen Mac mit Apple Silicon (M1 oder neuer) und macOS 14 Sonoma oder neuer, oder ein iPhone oder iPad mit iOS oder iPadOS 17 oder neuer. Kein Account nötig.',
    storeCta: 'Im App Store ansehen',
    wrongNote: 'Antworten stammen von einem Modell, das auf deinem Gerät läuft. Sie können falsch sein, also prüfe alles Wichtige.',
  },

  notFound: {
    metaTitle: 'Seite nicht gefunden — Witlet',
    description: 'Diese Seite gibt es nicht. Geh zur Witlet-Startseite oder zur Liste der Anleitungen.',
    title: 'Diese Seite gibt es hier nicht',
    text: 'Vielleicht ist die Adresse falsch geschrieben, oder die Seite wurde verschoben.',
    home: 'Zur Startseite',
    guides: 'Alle Anleitungen ansehen',
  },

  home: {
    metaTitle: 'Witlet — privater Offline-KI-Chat für deinen Mac',
    description:
      'Witlet prüft deinen Mac, zeigt passende KI-Modelle und richtet eines ein. Offline chatten, Fragen zu PDFs und Dokumenten, diktieren, aus jeder App fragen.',
    eyebrow: 'Für Mac, iPhone und iPad',
    title: 'Private KI, die auf dem Mac läuft, den du schon hast',
    subtitle:
      'Witlet prüft deinen Mac, zeigt, welche KI-Modelle zu deiner Aufgabe passen, und richtet eines ein. Nach einem Download funktioniert der Chat offline, und was du tippst, bleibt auf deinem Mac.',
    pointsTitle: 'Was Witlet macht',
    points: [
      {
        title: 'Wählt ein passendes Modell',
        text: 'Jedes Modell wird für deinen Mac in einfachen Worten bewertet, von „Passt hervorragend“ bis „Läuft nicht“, bevor du etwas herunterlädst.',
      },
      {
        title: 'Funktioniert offline',
        text: 'Das Modell läuft auf deinem Mac. Schalte den Flugmodus ein und chatte weiter.',
      },
      {
        title: 'Liest deine Dokumente',
        text: 'Hänge PDFs, Word-Dateien, Tabellen und mehr an. Sie werden auf deinem Mac gelesen, und Antworten verweisen auf die Seite, von der sie stammen.',
      },
      {
        title: 'Findet Antworten in deinen Dateien',
        text: 'Füge der Bibliothek Ordner hinzu und stelle Fragen zu allen auf einmal. Antworten zeigen die Datei und die Stelle, von der sie stammen.',
      },
      {
        title: 'Schreibt Meeting-Notizen',
        text: 'Nimm ein Meeting auf deinem Mac auf. Wenn du stoppst, schreibt Witlet eine Zusammenfassung, Entscheidungen und Aufgaben.',
      },
      {
        title: 'Antwortet aus jeder App',
        text: 'Markiere Text und wähle „Witlet fragen“ im Menü „Dienste“, oder drücke Control-Wahl-Befehl-Leertaste.',
      },
      {
        title: 'Hört zu und sieht hin',
        text: 'Diktiere eine Nachricht auf deinem Mac. Mit einem Modell, das sehen kann, hängst du bis zu vier Bilder an.',
      },
      {
        title: 'Deine Chats bleiben deine',
        text: 'Kein Account. Chats bleiben auf deinem Mac, und du kannst sie als reinen Text, Markdown oder PDF exportieren.',
      },
    ],
    needsTitle: 'Was du brauchst',
    needs: [
      'Einen Mac mit Apple Silicon (M1 oder neuer).',
      'macOS 14 Sonoma oder neuer.',
      'Mit 8 GB Arbeitsspeicher laufen kleine Modelle. 16 GB oder mehr sind komfortabler.',
      'Oder ein iPhone oder iPad mit iOS oder iPadOS 17 oder neuer.',
    ],
    guidesTitle: 'Anleitungen',
    guidesText: 'Fakten und Schritte zu jedem Modell, jeder Speichergröße, Aufgabe, Dokumentart und Funktion.',
    guidesCta: 'Alle Anleitungen ansehen',
    fullSite:
      'Die vollständige Witlet-Website mit Datenschutzrichtlinie, Nutzungsbedingungen und Support-Antworten gibt es auf Englisch.',
    fullSiteCta: 'Englische Website öffnen',
  },

  directory: {
    metaTitle: 'Witlet-Anleitungen: Modelle, Macs, Dokumente und Funktionen',
    description:
      'Alle Witlet-Anleitungen in einer Liste: KI-Modelle für den Mac, was zu welcher Speichergröße passt, Aufgaben, Dokumentarten und Funktionen.',
    title: 'Witlet-Anleitungen',
    intro:
      'Jede Anleitung beginnt mit den Fakten, zeigt dann, wie es in Witlet geht, und beantwortet häufige Fragen. Die Modellfakten stammen aus dem Katalog, den die App selbst verwendet.',
    sections: {
      models: { title: 'KI-Modelle', text: 'Was jedes Modell braucht und zu welchen Macs es passt.' },
      memory: { title: 'Nach Arbeitsspeicher', text: 'Was ein Mac mit 8, 16, 24, 32 oder 64 GB ausführen kann.' },
      use: { title: 'Aufgaben', text: 'Die sechs Assistenten, die in Witlet integriert sind.' },
      documents: { title: 'Dokumente', text: 'Die Dateitypen, die Witlet auf deinem Mac liest.' },
      features: { title: 'Funktionen', text: 'Was die App sonst noch kann und wie es geht.' },
    },
  },

  model: {
    metaTitle: '{name} offline auf dem Mac — Witlet',
    description:
      '{name} in Witlet für Mac: {size} Download, etwa {memory} Arbeitsspeicher im Betrieb. Passende Macs und Einrichtung.',
    title: '{name} offline auf deinem Mac nutzen',
    intro:
      '{name} ist eines der KI-Modelle, die Witlet herunterladen und auf einem Mac mit Apple Silicon ausführen kann. Nach dem Download antwortet es ohne Internetverbindung, und was du tippst, bleibt auf deinem Mac.',
    introVision: 'Es kann Bilder ansehen und Text lesen.',
    listLabel: '{name}: {size} Download',
    rows: {
      model: 'Modell',
      type: 'Typ',
      size: 'Download-Größe',
      memory: 'Arbeitsspeicher im Betrieb',
      parameters: 'Parameter',
      bits: 'Bits pro Gewicht',
      context: 'Längstes Gespräch',
      licence: 'Lizenz',
      source: 'Dateien stammen von',
      picks: 'Von Witlet mit Stern markiert für',
    },
    typeText: 'Nur Text',
    typeVision: 'Text und Bilder',
    memoryValue: 'Etwa {memory}, geschätzt für ein langes Alltagsgespräch',
    parametersActive: '{total}, davon sind jeweils {active} gleichzeitig im Einsatz',
    licenceAccept:
      'Witlet bittet dich vor dem Download, sie und die zugehörige Richtlinie zur zulässigen Nutzung zu akzeptieren.',
    sourceValue: 'Hugging Face, auf eine feste Version festgelegt und nach dem Download geprüft',
    picksValue: 'Macs mit {sizes} Arbeitsspeicher',
    picksNone: 'Keine der mit Stern markierten Empfehlungen. Es steht in der vollständigen Modellliste.',
    fitTitle: 'Auf welchen Macs läuft {name}?',
    fitIntro:
      'Diese Bewertungen beruhen auf der Speicherformel von Witlet für einen typischen Mac der jeweiligen Größe. Die App misst deinen tatsächlichen Mac und kann eine Bewertung herabsetzen, wenn wenig Arbeitsspeicher frei ist oder der Chip langsamer schreiben würde, als du liest.',
    fitColumns: { memory: 'Arbeitsspeicher im Mac', fit: 'Bewertung nach Arbeitsspeicher' },
    fitRow: 'Mac mit {n} GB',
    howTitle: 'So nutzt du {name} in Witlet',
    steps: [
      'Lade Witlet aus dem Mac App Store und öffne es. Die Einrichtung prüft Chip, Arbeitsspeicher und Speicherplatz deines Mac.',
      'Wähle, wobei du Hilfe möchtest. Schalte in der Modellliste „Technische Details“ ein, damit die echten Modellnamen zu sehen sind.',
      'Wähle {name} aus und starte den Download ({size}). Witlet prüft die Dateien, sobald sie angekommen sind.',
      'Wenn der Download fertig ist, öffnet sich der Chat. Ab dann funktioniert er offline.',
      'Du nutzt Witlet schon? Öffne Fenster ▸ Modelle (Umschalt-Befehl-M), suche {name} und lade das Modell herunter. Der Download läuft im Hintergrund, während du weiterchattest.',
    ],
    faq: {
      memoryQ: 'Wie viel Arbeitsspeicher braucht {name}?',
      memoryA:
        'Witlet schätzt etwa {memory} bei einem langen Alltagsgespräch. Auf einem typischen Mac erreicht das Modell ab {n} GB Arbeitsspeicher die Bewertung „Passt gut“ oder besser.',
      sizeQ: 'Wie groß ist der Download von {name}?',
      sizeA:
        '{size}. Witlet zeigt die Größe an, bevor etwas startet, prüft die Dateien, sobald sie angekommen sind, und macht dort weiter, wo der Download aufgehört hat, falls er unterbrochen wird.',
      picturesQ: 'Kann {name} Bilder ansehen?',
      picturesYes:
        'Ja. Du kannst pro Nachricht bis zu vier Bilder anhängen, einsetzen oder hineinziehen. Sie werden auf deinem Mac verkleinert und mit dem Chat gesichert.',
      picturesNo:
        'Nein. Es liest und schreibt nur Text. Fragen zu Dokumenten kann es trotzdem beantworten, weil Witlet PDFs, Word-Dateien und Tabellen auf deinem Mac in Text umwandelt. Für Bilder wählst du ein Modell mit der Kennzeichnung „Text und Bilder“.',
      offlineQ: 'Funktioniert {name} ohne Internet?',
      offlineA:
        'Ja, nach dem Download. Das Modell läuft auf deinem Mac, der Chat funktioniert also auch im Flugmodus.',
    },
  },

  memory: {
    metaTitle: 'KI-Modelle für einen Mac mit {n} GB, offline — Witlet',
    description:
      'Was ein Mac mit {n} GB Arbeitsspeicher offline ausführen kann: drei Modelle mit Stern von Witlet, ihre Download-Größen und wie jedes Katalogmodell passt.',
    title: 'KI-Modelle für einen Mac mit {n} GB Arbeitsspeicher',
    intro:
      'Bei einem Mac mit {n} GB Arbeitsspeicher rechnet Witlet damit, dass etwa {reserved} bei macOS und Alltags-Apps bleiben. Der Rest entscheidet, welche KI-Modelle gut laufen. Unten stehen die drei Modelle, die Witlet für diese Größe mit einem Stern markiert, danach alle Modelle, die es anbietet.',
    listLabel: 'Macs mit {n} GB Arbeitsspeicher',
    rows: {
      memory: 'Arbeitsspeicher im Mac',
      reserved: 'Für macOS und Apps reserviert',
      limit: 'Maximum für ein Modell',
      picks: 'Modelle mit Stern',
    },
    about: 'Etwa {value}',
    picksTitle: 'Die drei Modelle mit Stern',
    picksColumns: {
      option: 'Empfehlung',
      model: 'Modell',
      size: 'Download',
      memory: 'Arbeitsspeicher im Betrieb',
      fit: 'Bewertung nach Arbeitsspeicher',
    },
    allTitle: 'Alle Modelle auf einem Mac mit {n} GB',
    allIntro:
      'Die Bewertungen beruhen auf der Speicherformel von Witlet für einen typischen Mac dieser Größe. Die App misst deinen tatsächlichen Mac und kann eine Bewertung herabsetzen, wenn wenig Arbeitsspeicher frei ist oder der Chip langsamer schreiben würde, als du liest.',
    allColumns: { model: 'Modell', type: 'Typ', size: 'Download', fit: 'Bewertung nach Arbeitsspeicher' },
    steps: [
      'Du weißt nicht, wie viel Arbeitsspeicher dein Mac hat? Öffne das Apple-Menü und wähle „Über diesen Mac“.',
      'Öffne Witlet. Die Einrichtung liest Chip, Arbeitsspeicher und Speicherplatz aus und sagt dann in einem Satz, was dieser Mac ausführen kann.',
      'Wähle, wobei du Hilfe möchtest, dann eines der Modelle mit Stern, und lade es herunter.',
      'Chatte offline. Um später ein Modell hinzuzufügen oder zu entfernen, öffne Fenster ▸ Modelle (Umschalt-Befehl-M).',
    ],
    faq: {
      pickQ: 'Welches KI-Modell soll ich auf einem Mac mit {n} GB wählen?',
      pickA:
        'Witlet markiert drei mit einem Stern. Die schnelle und leichte Wahl ist {a}, die ausgewogene {b} und die gründlichste {c}. In der App werden sie in einfachen Worten beschrieben, und ihre Namen erscheinen, wenn „Technische Details“ eingeschaltet ist.',
      otherQ: 'Mein Mac hat eine andere Speichergröße. Welche Anleitung gilt?',
      otherA:
        'Witlet rechnet mit dem größten der Werte 8, 16, 24, 32 und 64 GB, den dein Mac erreicht. Ein Mac mit 18 GB wird wie einer mit 16 GB behandelt, ein Mac mit 96 GB wie einer mit 64 GB.',
      freezeQ: 'Kann ein Modell einen Mac mit {n} GB einfrieren lassen?',
      freezeA:
        'Witlet lädt kein Modell, das mehr Arbeitsspeicher braucht, als macOS ihm gibt oder als gerade frei ist. Stattdessen bekommst du eine verständliche Meldung. Wenn es knapp ist, kann es reichen, andere Apps zu schließen.',
      macsQ: 'Welche Macs unterstützt Witlet?',
      macsA:
        'Macs mit Apple Silicon (M1 oder neuer) und macOS 14 Sonoma oder neuer. Intel-Macs werden nicht unterstützt. 8 GB Arbeitsspeicher reichen für kleine Modelle, 16 GB oder mehr sind komfortabler.',
    },
  },

  use: {
    rows: {
      assistant: 'Assistent in Witlet',
      purpose: 'Wofür er da ist',
      behaviour: 'Wie er antwortet',
      models: 'Funktioniert mit',
      limits: 'Gut zu wissen',
    },
    modelsValue: 'Jedem Modell in Witlet. Dokumente lassen sich bei allen anhängen.',
    steps: [
      'Wähle bei der Einrichtung im Schritt „Deine Aufgabe“ den Assistenten „{label}“.',
      'Später: Beginne einen neuen Chat, klicke in der Symbolleiste auf die Assistententaste (Wahl-Befehl-A) und wähle „{label}“.',
      'Tippe deine Nachricht oder diktiere sie mit Umschalt-Befehl-D. Geht es um ein Dokument, hänge es mit Umschalt-Befehl-A an.',
      'Aus einer anderen App: Markiere Text, klicke bei gedrückter Control-Taste darauf und wähle Dienste ▸ Witlet fragen.',
    ],
    items: {
      write: {
        label: 'Schreiben und umschreiben',
        metaTitle: 'KI-Schreibassistent für den Mac, offline — Witlet',
        description:
          'E-Mails, Briefe und Beiträge schreiben und umschreiben, mit einem KI-Modell auf deinem Mac. Witlet funktioniert offline, und was du tippst, bleibt dort.',
        title: 'Ein Offline-Schreibassistent für deinen Mac',
        intro:
          '„Schreiben und umschreiben“ ist einer der sechs Assistenten, die in Witlet integriert sind. Er hilft bei E-Mails, Briefen und Beiträgen und läuft auf deinem Mac, sodass Entwürfe dort bleiben.',
        purpose: 'E-Mails, Briefe und Beiträge, in deinem eigenen Ton',
        behaviour: 'Er ist angewiesen, herzlich und klar zu schreiben und deine Aussage und deinen Ton beizubehalten.',
        limits:
          'Ein kleines Modell auf einem Mac mit 8 GB schreibt kürzere, einfachere Texte als ein größeres mit 16 GB oder mehr.',
        faq: [
          {
            q: 'Wird das, was ich schreibe, irgendwohin gesendet?',
            a: 'Nein. Das Modell läuft auf deinem Mac, und der Chat wird dort gespeichert. Nach dem Download des Modells funktioniert das Schreiben ohne Internetverbindung.',
          },
          {
            q: 'Bleibt mein eigener Ton erhalten?',
            a: 'Der Assistent ist angewiesen, deine Aussage und deinen Ton beizubehalten. Lies das Ergebnis, bevor du es abschickst. Antworten können falsch sein oder nicht nach dir klingen.',
          },
          {
            q: 'Kann ich ihn in Mail oder einer anderen App nutzen?',
            a: 'Ja. Markiere Text in einer beliebigen App, klicke bei gedrückter Control-Taste darauf und wähle Dienste ▸ Witlet fragen, oder drücke Control-Wahl-Befehl-Leertaste. Im Fenster gibt es die Aktion „Antwort entwerfen“.',
          },
        ],
      },
      summarise: {
        label: 'Dokumente zusammenfassen',
        metaTitle: 'Dokumente offline zusammenfassen am Mac — Witlet',
        description:
          'Die Kernpunkte langer Berichte und Artikel, von einem KI-Modell auf deinem Mac. Witlet liest PDFs, Word-Dateien und Tabellen, ohne sie hochzuladen.',
        title: 'Dokumente offline auf deinem Mac zusammenfassen',
        intro:
          '„Dokumente zusammenfassen“ ist einer der sechs Assistenten, die in Witlet integriert sind. Hänge einen Bericht oder Artikel an und frag nach den Kernpunkten. Die Datei wird auf deinem Mac gelesen und nicht hochgeladen.',
        purpose: 'Die Kernpunkte langer Berichte und Artikel',
        behaviour: 'Er ist angewiesen, genau und knapp zusammenzufassen, in einfacher Sprache.',
        limits:
          'Ein langes Dokument wird in Teile zerlegt, und nur die Teile, die am besten zur jeweiligen Frage passen, gehen an das Modell. Auf einem Mac mit 8 GB klappen kürzere Dokumente am besten.',
        faq: [
          {
            q: 'Wie lang darf ein Dokument sein?',
            a: 'Eine Nachricht kann bis zu drei Dokumente mit jeweils bis zu 25 MB enthalten. Ein langes Dokument wird in Teile zerlegt, und nur die Teile, die am besten zu deiner Frage passen, werden verwendet. Frag bei einer langen Datei also nach einem Thema auf einmal.',
          },
          {
            q: 'Welche Dateien kann ich anhängen?',
            a: 'PDFs, auch gescannte, Word, RTF, HTML, Markdown, reinen Text und Code sowie Excel-, CSV- und TSV-Tabellen. Numbers-Dateien und das ältere .xls-Format können nicht gelesen werden.',
          },
          {
            q: 'Wird das Dokument hochgeladen?',
            a: 'Nein. Witlet wandelt es auf deinem Mac in Text um. Der Chat behält diesen Text, nicht die Datei selbst.',
          },
        ],
      },
      study: {
        label: 'Lernen und erklären',
        metaTitle: 'KI-Lernhelfer für den Mac, offline — Witlet',
        description:
          'Klare, schrittweise Erklärungen neuer Themen, von einem KI-Modell auf deinem Mac. Witlet funktioniert offline und hilft daher auch ohne Empfang.',
        title: 'Ein Offline-Lernhelfer für deinen Mac',
        intro:
          '„Lernen und erklären“ ist einer der sechs Assistenten, die in Witlet integriert sind. Lass dir ein Thema Schritt für Schritt erklären. Er läuft auf deinem Mac und funktioniert daher auch ohne Empfang.',
        purpose: 'Klare, schrittweise Erklärungen neuer Themen',
        behaviour:
          'Er ist angewiesen, ein geduldiger Tutor zu sein, Schritt für Schritt zu erklären und nachzufragen, ob du es verstanden hast.',
        limits: 'Witlet ist keine offizielle Quelle für Prüfungen. Gleiche alles Wichtige mit deinen Kursunterlagen ab.',
        faq: [
          {
            q: 'Kann ich ohne Internetverbindung lernen?',
            a: 'Ja. Nach dem Download des Modells läuft der Chat auf deinem Mac, auch im Flugmodus.',
          },
          {
            q: 'Kann ich Fragen zu meinen Notizen oder einem Lehrbuchkapitel stellen?',
            a: 'Ja. Hänge pro Nachricht bis zu drei Dokumente an, etwa ein PDF oder eine Word-Datei. Antworten verweisen auf die Seite oder den Abschnitt, aus dem sie stammen.',
          },
          {
            q: 'Kann ich den Erklärungen vertrauen?',
            a: 'Nicht blind. Antworten stammen von einem Modell, das auf deinem Mac läuft, und können falsch oder unvollständig sein. Prüfe alles, was in einer Prüfung drankommt.',
          },
        ],
      },
      translate: {
        label: 'Übersetzen',
        metaTitle: 'Text offline übersetzen am Mac mit KI — Witlet',
        description:
          'Übersetze Text mit einem KI-Modell, das auf deinem Mac läuft. Witlet funktioniert offline und sendet nichts an einen Übersetzungsdienst.',
        title: 'Text offline auf deinem Mac übersetzen',
        intro:
          '„Übersetzen“ ist einer der sechs Assistenten, die in Witlet integriert sind. Setze Text ein oder diktiere ihn und bitte um eine andere Sprache. Das Modell läuft auf deinem Mac, der Text geht also an keinen Übersetzungsdienst.',
        purpose: 'Natürliche Übersetzungen zwischen Sprachen',
        behaviour: 'Er ist angewiesen, treu und natürlich zu übersetzen und Namen und Zahlen unverändert zu lassen.',
        limits:
          'Welche Sprachen gut funktionieren, hängt vom gewählten Modell ab. Witlet führt keine Sprachliste für die einzelnen Modelle, probiere es also zuerst mit einem kurzen Text.',
        faq: [
          {
            q: 'Welche Sprachen kann er übersetzen?',
            a: 'Das hängt vom Modell ab. Witlet veröffentlicht keine Sprachliste für die einzelnen Modelle. Probiere einen kurzen Text, den du prüfen kannst, und wechsle zu einem größeren Modell, wenn das Ergebnis schlecht ist.',
          },
          {
            q: 'Wird mein Text an einen Übersetzungsdienst gesendet?',
            a: 'Nein. Das Modell läuft auf deinem Mac. Nach dem Download funktioniert das Übersetzen ohne Internetverbindung.',
          },
          {
            q: 'Kann er ein ganzes Dokument übersetzen?',
            a: 'Du kannst ein Dokument anhängen und um Teile davon in einer anderen Sprache bitten. Ein langes Dokument wird in Teile zerlegt, und für jede Frage werden nur einige verwendet. Witlet ist also kein Werkzeug, um eine ganze Datei Seite für Seite zu übersetzen.',
          },
        ],
      },
      brainstorm: {
        label: 'Brainstorming und Planung',
        metaTitle: 'Brainstorming und Planung offline mit KI am Mac — Witlet',
        description:
          'Ideen, Namen, Gliederungen und Pläne von einem KI-Modell, das auf deinem Mac läuft. Witlet funktioniert offline, und unfertige Ideen bleiben dort.',
        title: 'Offline auf deinem Mac brainstormen und planen',
        intro:
          '„Brainstorming und Planung“ ist einer der sechs Assistenten, die in Witlet integriert sind. Bitte ihn um Ideen, Namen, Gliederungen oder einen Plan. Er läuft auf deinem Mac, sodass frühe Ideen privat bleiben.',
        purpose: 'Ideen, Namen, Gliederungen und Pläne',
        behaviour: 'Er ist angewiesen, ein kreativer Partner zu sein und vielfältige, praktische Ideen anzubieten.',
        limits:
          'Das Modell weiß nichts, was nach seinem Training passiert ist, und kann nichts online nachschlagen. Prüfe Fakten, Daten und Preise selbst.',
        faq: [
          {
            q: 'Kann er im Web nach Ideen suchen?',
            a: 'Nein. Witlet surft nicht im Web. Ideen kommen vom Modell auf deinem Mac, prüfe Fakten, Daten und Preise also selbst.',
          },
          {
            q: 'Kann ich zusammengehörige Chats beisammenhalten?',
            a: 'Ja. Leg sie in ein Projekt, einen benannten Ordner in der Seitenleiste. Ein Projekt kann einen eigenen Assistenten für neue Chats haben.',
          },
          {
            q: 'Kann ich einen Plan sichern, den er geschrieben hat?',
            a: 'Ja. Exportiere den Chat als reinen Text, Markdown oder PDF, oder kopiere die letzte Antwort mit Umschalt-Befehl-C.',
          },
        ],
      },
      code: {
        label: 'Hilfe beim Programmieren',
        metaTitle: 'KI-Programmierhelfer für den Mac, offline — Witlet',
        description:
          'Code erklären, korrigieren und schreiben, mit einem KI-Modell auf deinem Mac. Witlet funktioniert offline, färbt Code ein, und dein Quelltext bleibt dort.',
        title: 'Ein Offline-Programmierhelfer für deinen Mac',
        intro:
          '„Hilfe beim Programmieren“ ist einer der sechs Assistenten, die in Witlet integriert sind. Setze Code ein und bitte ihn, etwas zu erklären, zu korrigieren oder zu schreiben. Das Modell läuft auf deinem Mac, dein Quelltext wird also nirgendwohin gesendet.',
        purpose: 'Code erklären, korrigieren und schreiben',
        behaviour: 'Er ist angewiesen, sorgfältig zu sein, Korrekturen kurz zu erklären und Code zu zeigen.',
        limits:
          'Auf einem Mac mit 8 GB ist er gut für kurze Codeschnipsel. 16 GB oder mehr sind besser für größere Codeteile. Witlet führt Code nicht aus und testet ihn nicht.',
        faq: [
          {
            q: 'Wird mein Code an einen Server gesendet?',
            a: 'Nein. Das Modell läuft auf deinem Mac, und der Chat wird dort gespeichert.',
          },
          {
            q: 'Kann er meine Quelldateien lesen?',
            a: 'Ja. Hänge pro Nachricht bis zu drei Dateien mit jeweils bis zu 25 MB an. Quellcode, JSON und Logdateien werden als Text gelesen.',
          },
          {
            q: 'Welche Programmiersprachen kennt er?',
            a: 'Das hängt vom gewählten Modell ab. Witlet führt keine Sprachliste für die einzelnen Modelle. Code in Antworten wird je nach Sprache eingefärbt.',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: 'Dateitypen',
      perMessage: 'In einer Nachricht',
      models: 'Funktioniert mit',
      read: 'Wo gelesen wird',
      cites: 'Antworten verweisen auf',
      kept: 'Was der Chat behält',
      cannot: 'Nicht lesbar',
    },
    perMessageValue: 'Bis zu {count} Dokumente mit je {mb} MB',
    modelsValue: 'Jedem Modell, nicht nur solchen, die sehen können',
    readValue: 'Auf deinem Mac. Nichts wird hochgeladen.',
    keptValue: 'Den gelesenen Text, nicht die Datei',
    cites: { page: 'Seite', section: 'Abschnitt', row: 'Blatt und Zeile' },
    steps: [
      'Öffne einen Chat in Witlet.',
      'Klicke im Nachrichtenfeld auf die Büroklammer (Umschalt-Befehl-A), zieh die Datei darauf oder kopiere die Datei im Finder und setze sie ein.',
      'Stell deine Frage. Auch Folgefragen nutzen das Dokument.',
      'Im Finder kannst du auch Dateien auswählen, bei gedrückter Control-Taste klicken und Dienste ▸ Witlet zu Dateien fragen wählen.',
    ],
    commonFaq: [
      {
        q: 'Wird meine Datei hochgeladen?',
        a: 'Nein. Witlet wandelt die Datei auf deinem Mac in Text um, und auch das Modell, das antwortet, läuft auf deinem Mac. Der Chat behält den Text, nicht die Datei.',
      },
      {
        q: 'Wie lang darf das Dokument sein?',
        a: 'Eine Datei kann bis zu 25 MB groß sein, und eine Nachricht kann bis zu drei enthalten. Ein langes Dokument wird in Teile zerlegt, und nur die Teile, die am besten zur jeweiligen Frage passen, gehen an das Modell. Die Kontextanzeige zeigt, wenn das passiert.',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Mit einem PDF chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu einem PDF, mit einem KI-Modell auf deinem Mac. Witlet liest es lokal, lädt nichts hoch und verweist in Antworten auf die Seite.',
        title: 'Offline auf deinem Mac mit einem PDF chatten',
        intro:
          'Witlet liest ein PDF auf deinem Mac, und du kannst Fragen dazu stellen. Die Datei wird nicht hochgeladen, und Antworten verweisen auf die Seite, von der sie stammen.',
        cannot: 'Passwortgeschützte PDFs. Entferne das Passwort und hänge die Datei dann erneut an.',
        faq: [
          {
            q: 'Kann es ein gescanntes PDF lesen?',
            a: 'Ja. Gescannte Seiten werden per Texterkennung auf deinem Mac gelesen. Wenn keine Wörter zu erkennen sind, sagt Witlet das.',
          },
          {
            q: 'Kann es ein PDF mit Passwort öffnen?',
            a: 'Nein. Entferne zuerst das Passwort und hänge die Datei dann erneut an.',
          },
        ],
      },
      'scanned-pdf': {
        label: 'Gescanntes PDF',
        metaTitle: 'Fragen zu gescanntem PDF, offline am Mac — Witlet',
        description:
          'Witlet liest gescannte PDF-Seiten per Texterkennung auf deinem Mac und beantwortet Fragen dazu mit einem lokalen KI-Modell. Nichts wird hochgeladen.',
        title: 'Offline Fragen zu einem gescannten PDF stellen',
        intro:
          'Ein gescanntes PDF enthält Bilder von Seiten, keinen Text. Witlet erkennt die Wörter auf deinem Mac, und danach kannst du Fragen dazu stellen. Nichts wird an einen Erkennungsdienst gesendet.',
        cannot:
          'Scans, auf denen keine Wörter zu erkennen sind, etwa leere Seiten oder Bilder ohne Schrift. Witlet sagt das.',
        faq: [
          {
            q: 'Wird der Scan an einen Erkennungsdienst gesendet?',
            a: 'Nein. Die Wörter werden auf deinem Mac erkannt.',
          },
          {
            q: 'Braucht es ein Modell, das sehen kann?',
            a: 'Nein. Gescannte Seiten werden zuerst zu Text, das funktioniert also mit jedem Modell.',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Mit einem Word-Dokument chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu einer Word-Datei (.docx oder .doc), mit einem KI-Modell auf deinem Mac. Witlet liest sie lokal und verweist in Antworten auf den Abschnitt.',
        title: 'Offline auf deinem Mac mit einem Word-Dokument chatten',
        intro:
          'Witlet liest Word-Dateien auf deinem Mac, sowohl .docx als auch das ältere .doc, und du kannst Fragen dazu stellen. Word muss dafür nicht installiert sein, und die Datei wird nicht hochgeladen.',
        cannot: 'Für Word-Dateien ist nichts aufgeführt. Eine Datei ohne lesbaren Text wird gemeldet.',
        faq: [
          {
            q: 'Muss Microsoft Word installiert sein?',
            a: 'Nein. Witlet liest die Datei selbst.',
          },
          {
            q: 'Wird mein Dokument verändert?',
            a: 'Nein. Witlet liest die Datei nur. Um eine Antwort zu verwenden, kopiere sie und setze sie in dein Dokument ein.',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Fragen zu einer Excel-Datei, offline am Mac — Witlet',
        description:
          'Stell Fragen zu einer Excel-Arbeitsmappe (.xlsx), mit einem KI-Modell auf deinem Mac. Witlet liest jedes Blatt als Tabelle und kann auf Zeilen verweisen.',
        title: 'Offline Fragen zu einer Excel-Datei stellen',
        intro:
          'Witlet liest eine Excel-Arbeitsmappe (.xlsx) auf deinem Mac, eine Tabelle pro Blatt, und du kannst Fragen dazu stellen. Antworten können auf das Blatt und die Zeile verweisen, aus denen sie stammen.',
        cannot:
          'Das ältere .xls-Format und Numbers-Dateien. Sichere eine .xls-Datei als .xlsx oder CSV. In Numbers wählst du Ablage ▸ Exportieren ▸ Excel oder CSV.',
        faq: [
          {
            q: 'Kann es .xls- oder Numbers-Dateien lesen?',
            a: 'Nein. Sichere eine .xls-Datei als Excel-Arbeitsmappe (.xlsx) oder CSV. In Numbers wählst du Ablage ▸ Exportieren ▸ Excel oder CSV und hängst dann diese Datei an.',
          },
          {
            q: 'Kann es für mich rechnen?',
            a: 'Es kann Fragen zur Tabelle beantworten, aber ein Modell kann sich verrechnen. Prüfe Summen in deiner Tabellenkalkulation.',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Fragen zu einer CSV-Datei, offline am Mac — Witlet',
        description:
          'Stell Fragen zu einer CSV- oder TSV-Datei, mit einem KI-Modell auf deinem Mac. Witlet liest sie lokal als Tabelle und kann auf eine Zeile verweisen.',
        title: 'Offline Fragen zu einer CSV-Datei stellen',
        intro:
          'Witlet liest CSV- und TSV-Dateien auf deinem Mac als Tabellen, und du kannst Fragen dazu stellen. Antworten können auf die Zeile verweisen, aus der sie stammen, und die Datei wird nicht hochgeladen.',
        cannot: 'Für CSV- und TSV-Dateien ist nichts aufgeführt. Eine Datei ohne lesbaren Text wird gemeldet.',
        faq: [
          {
            q: 'Liest es auch tabulatorgetrennte Dateien?',
            a: 'Ja. Sowohl kommagetrennte (.csv) als auch tabulatorgetrennte (.tsv) Dateien werden als Tabellen gelesen.',
          },
          {
            q: 'Kann es für mich rechnen?',
            a: 'Es kann Fragen zur Tabelle beantworten, aber ein Modell kann sich verrechnen. Prüfe Summen in einer Tabellenkalkulation.',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Mit Markdown-Notizen chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu Markdown-Dateien, mit einem KI-Modell auf deinem Mac. Witlet liest .md-Dateien lokal und kann Chats auch als Markdown exportieren.',
        title: 'Offline auf deinem Mac mit Markdown-Notizen chatten',
        intro:
          'Witlet liest Markdown-Dateien (.md und .markdown) auf deinem Mac, und du kannst Fragen dazu stellen. Antworten werden als formatierter Text geschrieben, und ein Chat lässt sich als Markdown exportieren.',
        cannot: 'Für Markdown-Dateien ist nichts aufgeführt. Eine Datei ohne lesbaren Text wird gemeldet.',
        faq: [
          {
            q: 'Kann ich die Antwort als Markdown bekommen?',
            a: 'Ja. Exportiere den Chat mit Umschalt-Befehl-E als Markdown. Die Datei hat ein YAML-Front-Matter mit Titel, Modell und Datumsangaben.',
          },
          {
            q: 'Wie viele Markdown-Dateien kann ich anhängen?',
            a: 'Bis zu drei pro Nachricht, mit jeweils bis zu 25 MB.',
          },
        ],
      },
      text: {
        label: 'Reiner Text',
        metaTitle: 'Mit Text- oder Logdatei chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu reinen Text- und Logdateien, mit einem KI-Modell auf deinem Mac. Witlet liest sie lokal, und nichts wird hochgeladen.',
        title: 'Offline mit einer Text- oder Logdatei chatten',
        intro:
          'Witlet liest reine Text- und Logdateien auf deinem Mac, und du kannst Fragen dazu stellen. Nichts wird hochgeladen, ein Log mit privaten Angaben bleibt also auf deinem Mac.',
        cannot: 'Für Textdateien ist nichts aufgeführt. Eine Datei ohne lesbaren Text wird gemeldet.',
        faq: [
          {
            q: 'Kann es ein sehr langes Log lesen?',
            a: 'Eine Datei kann bis zu 25 MB groß sein. Eine lange Datei wird in Teile zerlegt, und nur die Teile, die am besten zu deiner Frage passen, gehen an das Modell. Nenne also den Fehler oder die Uhrzeit, um die es dir geht.',
          },
          {
            q: 'Kann ich Text ohne Datei einsetzen?',
            a: 'Ja. Setze ihn ins Nachrichtenfeld ein, oder markiere ihn in einer anderen App und wähle Dienste ▸ Witlet fragen.',
          },
        ],
      },
      code: {
        label: 'Code und JSON',
        metaTitle: 'Fragen zu Code- und JSON-Dateien, offline am Mac — Witlet',
        description:
          'Stell Fragen zu Quellcode- und JSON-Dateien, mit einem KI-Modell auf deinem Mac. Witlet liest sie lokal, dein Code wird also nirgendwohin gesendet.',
        title: 'Offline Fragen zu Code- und JSON-Dateien stellen',
        intro:
          'Witlet liest Quellcode- und JSON-Dateien auf deinem Mac als Text, und du kannst Fragen dazu stellen. Das Modell läuft lokal, dein Code wird also an keinen Server gesendet.',
        cannot: 'Witlet liest Code. Es führt ihn nicht aus und testet ihn nicht.',
        faq: [
          {
            q: 'Wie viele Dateien kann ich anhängen?',
            a: 'Bis zu drei pro Nachricht, mit jeweils bis zu 25 MB.',
          },
          {
            q: 'Wird Code in Antworten hervorgehoben?',
            a: 'Ja. Code in Antworten wird je nach Sprache eingefärbt und hat eine Taste zum Kopieren.',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Mit einer HTML-Datei chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu einer gesicherten Webseite, mit einem KI-Modell auf deinem Mac. Witlet liest den Text der HTML-Datei lokal und lädt nichts hoch.',
        title: 'Offline auf deinem Mac mit einer HTML-Datei chatten',
        intro:
          'Witlet liest den Text einer gesicherten HTML-Datei auf deinem Mac, und du kannst Fragen dazu stellen. Skripte und Stile werden weggelassen, und Überschriften markieren die Abschnitte, auf die Antworten verweisen.',
        cannot: 'Webadressen. Witlet öffnet selbst keine Webseiten, sichere die Seite also zuerst als Datei.',
        faq: [
          {
            q: 'Kann ich ihm eine Webadresse geben?',
            a: 'Nein. Witlet öffnet keine Webseiten. Sichere die Seite als HTML-Datei, oder markiere den Text in deinem Browser und wähle Dienste ▸ Witlet fragen.',
          },
          {
            q: 'Liest es die Bilder auf der Seite?',
            a: 'Nein. Es liest den Text der HTML-Datei.',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Mit einem RTF-Dokument chatten, offline am Mac — Witlet',
        description:
          'Stell Fragen zu RTF- und RTFD-Dokumenten, mit einem KI-Modell auf deinem Mac. Witlet liest sie lokal, und nichts wird hochgeladen.',
        title: 'Offline auf deinem Mac mit einem RTF-Dokument chatten',
        intro:
          'Witlet liest Rich-Text-Dokumente (.rtf und .rtfd) auf deinem Mac, und du kannst Fragen dazu stellen. Die Datei wird nicht hochgeladen.',
        cannot: 'Für RTF-Dateien ist nichts aufgeführt. Eine Datei ohne lesbaren Text wird gemeldet.',
        faq: [
          {
            q: 'Liest es auch .rtfd-Dateien?',
            a: 'Ja. Witlet liest sowohl .rtf- als auch .rtfd-Dokumente.',
          },
          {
            q: 'Wird mein Dokument verändert?',
            a: 'Nein. Witlet liest die Datei nur.',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'KI in jeder Mac-App fragen, offline: Quick Ask — Witlet',
        description:
          'Markiere Text in einer beliebigen Mac-App und frag Witlet dazu, über das Menü „Dienste“ oder per Kurzbefehl. Ein kleines Fenster antwortet auf deinem Mac.',
        title: 'Mit Quick Ask aus jeder Mac-App fragen',
        intro:
          'Quick Ask ist ein kleines Fenster, das sich über der App öffnet, in der du gerade bist. Markiere Text, stell eine Frage oder wähle eine Schnellaktion, und das Modell auf deinem Mac antwortet. Nichts aus dem Fenster wird gesichert, außer du willst es so.',
        rows: [
          ['Öffnet sich mit', 'Control-Wahl-Befehl-Leertaste, von überall, auch über Apps im Vollbildmodus'],
          ['Aus markiertem Text', 'Dienste ▸ Witlet fragen oder Dienste ▸ Mit Witlet zusammenfassen'],
          ['Aus Dateien im Finder', 'Dienste ▸ Witlet zu Dateien fragen'],
          ['Schnellaktionen', 'Zusammenfassen, Erklären, Kernpunkte, Antwort entwerfen (Befehl-1 bis Befehl-4)'],
          [
            'Gesichert',
            'Nichts, außer du wählst „In Witlet fortsetzen“. Das Fenster wird geleert, wenn es 10 Minuten ausgeblendet war.',
          ],
          ['Berechtigungen', 'Es sind keine zusätzlichen Berechtigungen nötig'],
        ],
        steps: [
          'Markiere Text in Mail, Safari oder einer anderen App.',
          'Klicke bei gedrückter Control-Taste auf die Auswahl und wähle Dienste ▸ Witlet fragen, oder drücke Control-Wahl-Befehl-Leertaste.',
          'Tippe eine Frage oder wähle eine Schnellaktion wie „Zusammenfassen“ oder „Antwort entwerfen“.',
          'Kopiere die Antwort mit Umschalt-Befehl-C, oder wähle „In Witlet fortsetzen“, um sie als gesicherten Chat zu behalten.',
        ],
        faq: [
          {
            q: 'Kann ich den Tastaturkurzbefehl ändern?',
            a: 'Ja. Öffne Witlet ▸ Einstellungen ▸ Quick Ask, um ihn zu ändern oder auszuschalten. Sind die Tasten schon belegt, sagt Witlet das und behält die alten.',
          },
          {
            q: 'Muss Witlet geöffnet sein?',
            a: 'Solange der Kurzbefehl eingeschaltet ist, läuft Witlet weiter, nachdem sein letztes Fenster geschlossen wurde. In Einstellungen ▸ Quick Ask kannst du außerdem festlegen, dass es bei der Anmeldung geöffnet wird.',
          },
          {
            q: 'Wird der markierte Text irgendwohin gesendet?',
            a: 'Nein. macOS übergibt die Auswahl auf deinem Mac an Witlet, und das Modell, das antwortet, läuft dort.',
          },
        ],
      },
      dictation: {
        label: 'Diktieren',
        metaTitle: 'Nachrichten diktieren im Offline-KI-Chat am Mac — Witlet',
        description:
          'Sprich deine Nachricht in Witlet für Mac. Erkannt wird sie nur auf deinem Mac, ohne Ausweichen auf einen Server, und nichts geht raus, bevor du sendest.',
        title: 'Deine Nachricht auf deinem Mac diktieren',
        intro:
          'In Witlet kannst du eine Nachricht sprechen, und die Wörter erscheinen im Nachrichtenfeld, während du redest. Du wählst die Sprache, die du sprichst, und lädst sie einmal. Danach wird Sprache auf deinem Mac erkannt, und die Aufnahme wird nirgendwohin gesendet.',
        rows: [
          ['Startet mit', 'Dem Mikrofon im Nachrichtenfeld oder Umschalt-Befehl-D'],
          ['Erkannt', 'Nur auf deinem Mac'],
          ['Sprachen', '95 Sprachen und Varianten, jede wird einmal geladen (etwa 35 MB)'],
          ['Wohin die Wörter gehen', 'Ins Nachrichtenfeld, an die Einfügemarke, während du sprichst'],
          ['Aufbewahrt', 'Der Text, den du sendest. Es wird keine Aufnahme aufbewahrt.'],
          ['Abbrechen', 'Esc nimmt die diktierten Wörter wieder heraus'],
          ['Optionen', 'Doppelklicke auf das Mikrofon, um ein anderes Mikrofon, die Sprache oder „Zum Aufnehmen halten“ zu wählen'],
          ['Berechtigungen', 'macOS fragt beim ersten Mal nach dem Mikrofon'],
        ],
        steps: [
          'Klicke im Nachrichtenfeld auf das Mikrofon oder drücke Umschalt-Befehl-D.',
          'Wähle beim ersten Mal die Sprache, die du sprichst, und lade sie. Erlaube dann das Mikrofon, wenn macOS fragt.',
          'Sprich. Die Wörter erscheinen im Nachrichtenfeld, während du redest, und du kannst gleichzeitig tippen.',
          'Klicke zum Stoppen noch einmal auf das Mikrofon oder drücke den Zeilenschalter. Bearbeite die Wörter, wenn du magst, und sende dann.',
        ],
        faq: [
          {
            q: 'Wird meine Stimme an einen Server gesendet?',
            a: 'Nein. Sprache wird auf deinem Mac erkannt, ohne Ausweichen auf einen Server. Nur der Download der Sprache braucht einmal das Internet.',
          },
          {
            q: 'In welchen Sprachen kann ich diktieren?',
            a: 'In 95 Sprachen und Varianten. Deine änderst du unter Einstellungen ▸ Stimme, wo du Downloads auch löschen kannst. Für Tagalog und Haitianisch ist die Spracheingabe nicht verfügbar.',
          },
          {
            q: 'Wird eine Aufnahme aufbewahrt?',
            a: 'Nein. Die Wörter kommen ins Nachrichtenfeld, und die Aufnahme wird nicht aufbewahrt.',
          },
          {
            q: 'Das Diktieren startet nicht. Was soll ich prüfen?',
            a: 'Prüfe, ob du unter Einstellungen ▸ Stimme eine gesprochene Sprache gewählt hast und ob Witlet in den Systemeinstellungen das Mikrofon verwenden darf. Ist das Mikrofon ausgeschaltet, sagt es das Nachrichtenfeld und kann die Systemeinstellungen öffnen.',
          },
        ],
      },
      'voice-mode': {
        label: 'Sprachmodus',
        metaTitle: 'Mit Offline-KI sprechen: Mac, iPhone und iPad — Witlet',
        description:
          'Sprich in Witlet freihändig mit einem KI-Modell. Es hört zu, antwortet laut und stoppt, wenn du dazwischenredest. Deine Stimme bleibt auf dem Gerät.',
        title: 'Freihändig mit deinem Modell sprechen',
        intro:
          'Im Sprachmodus sprichst du mit dem Modell, statt zu tippen. Witlet hört zu, sendet das Gesagte, wenn du eine Pause machst, und liest die Antwort vor, während sie entsteht. Alles geschieht nur auf deinem Gerät.',
        rows: [
          ['Startet mit', 'Der Wellenform-Taste im Nachrichtenfeld oder Control-Befehl-V am Mac'],
          ['Läuft auf', 'Mac, iPhone und iPad'],
          ['Sprachen', '95 Sprachen und Varianten, jede wird einmal geladen (etwa 35 MB)'],
          ['Unterbrechen', 'Sprich in die Antwort hinein, und sie stoppt'],
          ['Aufbewahrt', 'Die Wörter, im Chat. Es wird keine Aufnahme aufbewahrt.'],
          ['Einstellungen', 'Einstellungen ▸ Stimme: Sprache, Stimme und Sprechtempo'],
        ],
        steps: [
          'Öffne einen Chat und drücke die Wellenform-Taste, oder wähle am Mac Chat ▸ Sprachchat starten.',
          'Wähle beim ersten Mal die Sprache, die du sprichst, lade sie und erlaube das Mikrofon.',
          'Sprich. Wenn du eine Pause machst, sendet Witlet das Gesagte und liest die Antwort vor.',
          'Rede dazwischen, um zu unterbrechen. Am Ende steht das ganze Gespräch im Chat.',
        ],
        faq: [
          {
            q: 'Wird meine Stimme an einen Server gesendet?',
            a: 'Nein. Sprache wird auf deinem Gerät in Text umgewandelt, und eine der Stimmen von Apple liest die Antwort auf deinem Gerät vor. Es wird keine Aufnahme aufbewahrt.',
          },
          {
            q: 'Funktioniert der Sprachmodus offline?',
            a: 'Ja, sobald ein Modell und deine Sprache geladen sind.',
          },
          {
            q: 'Was, wenn ich nichts mehr sage?',
            a: 'Nach etwa 30 Sekunden Stille pausiert Witlet und schaltet das Mikrofon aus. Starte wieder, wenn du so weit bist.',
          },
        ],
      },
      'iphone-ipad': {
        label: 'iPhone und iPad',
        metaTitle: 'Privater Offline-KI-Chat auf iPhone und iPad — Witlet',
        description:
          'Nutze mit Witlet ein KI-Modell auf deinem iPhone oder iPad. Chatte offline, sprich freihändig und frag zu Fotos, Scans und Dateien. Ohne Account.',
        title: 'Witlet auf iPhone und iPad',
        intro:
          'Witlet führt KI-Modelle auf iPhone und iPad aus wie auf dem Mac. Die Einrichtung prüft das Gerät, empfiehlt Modelle, die in den Speicher passen, und lädt das gewählte. Danach funktioniert der Chat offline.',
        rows: [
          ['Benötigt', 'iOS oder iPadOS 17 oder neuer. Kann das Gerät kein Modell ausführen, sagt es die Einrichtung.'],
          ['Chats', 'Wische auf dem iPhone über den Chat, um die Liste zu öffnen. Auf dem iPad kann sie neben dem Chat bleiben.'],
          ['Anhängen', 'Fotos, neue Aufnahmen mit der Kamera, gescannte Dokumente und Dateien'],
          ['Sprechen', 'Tippe zum Diktieren auf das Mikrofon, oder halte es und lass los, wenn du fertig bist'],
          ['Nicht lesbar', 'Word-Dateien. Exportiere sie vorher als PDF.'],
          ['Nur auf dem Mac', 'Bibliothek, Meetings, Quick Ask, Kurzbefehle und der lokale Server'],
        ],
        steps: [
          'Lade Witlet auf deinem iPhone oder iPad aus dem App Store und öffne es.',
          'Lass die Einrichtung das Gerät prüfen, und wähle dann, wobei du Hilfe möchtest.',
          'Wähle ein empfohlenes Modell und lade es. Der Download läuft weiter, wenn du die App verlässt.',
          'Chatte, diktiere oder starte einen Sprachchat. Das geht auch im Flugmodus.',
        ],
        faq: [
          {
            q: 'Werden meine Chats mit dem Mac synchronisiert?',
            a: 'Nein. Chats bleiben auf dem Gerät, auf dem du sie geschrieben hast. Du kannst einen Chat selbst exportieren oder teilen.',
          },
          {
            q: 'Welche Modelle laufen auf meinem iPhone?',
            a: 'Das hängt davon ab, wie viel Speicher iOS Witlet erlaubt. Geräte mit 4 GB bekommen nur die kleinsten Modelle. Bei jedem Modell steht vor dem Download, wie gut es passt.',
          },
          {
            q: 'Was passiert, wenn ich die App während einer Antwort verlasse?',
            a: 'iOS stoppt das Modell im Hintergrund. Was schon geschrieben ist, bleibt erhalten, und du kannst die Antwort fortsetzen, wenn du zurückkommst.',
          },
        ],
      },
      pictures: {
        label: 'Bilder',
        metaTitle: 'Offline-KI zu Bildern befragen am Mac — Witlet',
        description:
          'Mit einem Modell, das sehen kann, hängst du in Witlet für Mac bis zu vier Bilder pro Nachricht an. Sie werden auf deinem Mac verkleinert, nie hochgeladen.',
        title: 'Mit einem Modell, das sehen kann, nach Bildern fragen',
        intro:
          'Einige Modelle in Witlet können Bilder ansehen und Text lesen. Hänge ein Foto, ein Bildschirmfoto oder ein Diagramm an und frag danach. Das Bild bleibt auf deinem Mac.',
        rows: [
          ['Voraussetzung', 'Ein Modell, das in der Modellliste mit „Text und Bilder“ gekennzeichnet ist'],
          ['In einer Nachricht', 'Bis zu 4 Bilder'],
          ['So fügst du sie hinzu', 'Büroklammer (Umschalt-Befehl-A), einsetzen oder aufs Nachrichtenfeld ziehen'],
          ['Vorbereitung', 'Auf deinem Mac verkleinert und als kleine JPEGs mit dem Chat gesichert'],
          ['Hochgeladen', 'Nie'],
        ],
        steps: [
          'Öffne Fenster ▸ Modelle (Umschalt-Befehl-M) und lade ein Modell herunter, das mit „Text und Bilder“ gekennzeichnet ist.',
          'Klicke in einem Chat, der dieses Modell verwendet, auf die Büroklammer, oder setze ein Bild ein oder zieh es aufs Nachrichtenfeld.',
          'Stell deine Frage zum Bild.',
        ],
        faq: [
          {
            q: 'Welche Modelle können Bilder sehen?',
            a: 'Die, die in der Modellliste mit „Text und Bilder“ gekennzeichnet sind. Die Modell-Anleitungen auf dieser Website sagen für jedes Modell, ob es das kann.',
          },
          {
            q: 'Was passiert bei einem reinen Textmodell?',
            a: 'Ein reines Textmodell kann keine Bilder ansehen. Witlet liest stattdessen die Wörter im Bild auf deinem Mac als Text ein, wie bei Dokumenten, sodass du trotzdem danach fragen kannst.',
          },
          {
            q: 'Werden meine Bilder hochgeladen?',
            a: 'Nein. Sie werden auf deinem Mac verkleinert und mit diesem Chat gesichert.',
          },
        ],
      },
      tables: {
        label: 'Tabellen aus Bildern',
        metaTitle: 'Tabelle aus einem Bild in Excel umwandeln am Mac — Witlet',
        description:
          'Witlet für Mac findet die Tabelle in einem Foto oder Bildschirmfoto. Prüfe und korrigiere sie, dann kopiere sie oder sichere sie als CSV oder Excel.',
        title: 'Aus dem Bild einer Tabelle eine Tabelle zum Bearbeiten machen',
        intro:
          'Gib Witlet ein Foto oder Bildschirmfoto einer gedruckten Tabelle, und es zeigt die Tabelle als Raster neben dem Bild. Prüfe sie, korrigiere, was nicht stimmt, und kopiere sie oder sichere sie als Datei. Das Bild bleibt auf deinem Mac.',
        rows: [
          ['Startet mit', '„Tabelle extrahieren“ bei einem Bild im Chat oder Ablage ▸ Tabelle aus Bild extrahieren'],
          ['Liest', 'Gedruckten Text, keine Handschrift und keine Diagramme'],
          ['Unsichere Zellen', 'Sind eingefärbt, damit du sie zuerst prüfen kannst'],
          ['Du kannst ändern', 'Jede Zelle, die Zeilen und Spalten und ob die erste Zeile eine Kopfzeile ist'],
          ['Kopieren', 'Als Tabelle für Numbers, Excel oder Pages oder als Markdown'],
          ['Sichern als', 'CSV oder Excel'],
          ['Hochgeladen', 'Nie. Die Tabelle wird auf deinem Mac gefunden.'],
        ],
        steps: [
          'Klicke bei gedrückter Control-Taste auf ein Bild im Nachrichtenfeld oder in einem Chat und wähle „Tabelle extrahieren“. Für ein Bild in einer Datei wählst du Ablage ▸ Tabelle aus Bild extrahieren.',
          'Vergleiche das Raster mit dem Bild und fang bei den eingefärbten Zellen an. Mit einem Doppelklick korrigierst du eine Zelle.',
          'Füge bei Bedarf Zeilen und Spalten hinzu oder entferne sie, und gib an, ob die erste Zeile eine Kopfzeile ist.',
          'Kopiere die Tabelle mit Befehl-C, sichere sie als CSV oder Excel, oder wähle „Zu dieser Tabelle fragen“, um im Chat danach zu fragen.',
        ],
        faq: [
          {
            q: 'Wie genau ist das?',
            a: 'Es können Fehler vorkommen. Witlet kann ein Zeichen falsch lesen, zum Beispiel O statt 0, zwei Spalten verbinden oder eine teilen. Vergleiche das Raster mit dem Bild, bevor du dich darauf verlässt.',
          },
          {
            q: 'Brauche ich ein Modell, das Bilder sehen kann?',
            a: 'Nein. Die Tabelle wird per Texterkennung auf deinem Mac gefunden, nicht vom Modell.',
          },
          {
            q: 'Wie lange dauert es?',
            a: 'Meist ein paar Sekunden. Während Witlet eine Antwort schreibt, kann es deutlich länger dauern, und das Fenster sagt das auch.',
          },
          {
            q: 'Was, wenn Witlet keine Tabelle findet?',
            a: 'Dann sagt es das und bietet dir stattdessen den Text im Bild an.',
          },
        ],
      },
      library: {
        label: 'Bibliothek',
        metaTitle: 'Eigene Dateien offline durchsuchen und befragen am Mac — Witlet',
        description:
          'Füge in Witlet für Mac Ordner zur Bibliothek hinzu, durchsuche den Text ihrer Dateien und stell Fragen dazu. Antworten nennen Datei und Stelle.',
        title: 'Deine Ordner durchsuchen und ihnen Fragen stellen',
        intro:
          'Füge der Bibliothek Ordner hinzu, und Witlet liest den Text ihrer Dateien auf deinem Mac. Danach kannst du alle beim Tippen durchsuchen oder im Chat eine Frage stellen. Die Antwort zeigt, aus welchen Dateien sie stammt.',
        rows: [
          ['Einrichten', 'Einstellungen ▸ Bibliothek ▸ Ordner hinzufügen'],
          ['Liest', 'PDF, Word, RTF, Text, Markdown, Code, HTML, Excel und CSV sowie den Text in Bildern'],
          ['Suchen', 'Ablage ▸ Bibliothek durchsuchen (Umschalt-Befehl-F)'],
          ['Fragen', 'Die Büchertaste im Nachrichtenfeld: „Meine Bibliothek“ oder ein einzelner Ordner'],
          ['Antworten zeigen', 'Nummerierte Quellen, jeweils mit der Datei und der Stelle darin'],
          [
            'Ausgelassen',
            'Unter anderem Dateien über 25 MB, passwortgeschützte Dateien und iCloud-Dateien, die nicht auf deinem Mac sind. „Übersprungene Dateien zeigen“ nennt für jede den Grund.',
          ],
          ['Deine Dateien', 'Werden nie geändert und nie hochgeladen'],
        ],
        steps: [
          'Öffne Witlet ▸ Einstellungen ▸ Bibliothek, klicke auf „Ordner hinzufügen“ und wähle einen Ordner. Witlet liest seine Dateien im Hintergrund.',
          'Um etwas zu finden, wähle Ablage ▸ Bibliothek durchsuchen (Umschalt-Befehl-F) und tippe los. Wähle ein Ergebnis, um den Text rund um den Treffer zu sehen.',
          'Um eine Frage zu stellen, klicke im Nachrichtenfeld auf die Büchertaste, wähle „Meine Bibliothek“ oder einen Ordner und sende deine Frage.',
          'Klicke unter der Antwort auf eine Quelle, um die zugehörige Textstelle zu lesen. Von dort kannst du die Datei öffnen.',
        ],
        faq: [
          {
            q: 'Was passiert, wenn sich meine Dateien ändern?',
            a: 'Solange Witlet geöffnet ist, wird eine Datei, die du hinzufügst, bearbeitest, umbenennst oder löschst, ein paar Sekunden später in der Bibliothek aktualisiert. Änderungen aus der Zeit, in der Witlet geschlossen war, werden beim nächsten Öffnen nachgeholt.',
          },
          {
            q: 'Was, wenn die Antwort nicht in meinen Dateien steht?',
            a: 'Wenn in der Bibliothek nichts passt, sagt Witlet das, statt das Modell aus dem Gedächtnis antworten zu lassen. Du kannst dann „Ohne Bibliothek fragen“ wählen.',
          },
          {
            q: 'Findet sie denselben Gedanken in anderen Worten?',
            a: 'Ja, mit einem weiteren Download von 252 MB, den du unter Einstellungen ▸ Bibliothek ▸ Suche nach Bedeutung findest. Witlet findet dann auch Stellen, die dasselbe mit anderen Worten oder in einer anderen Sprache sagen. Deine Dateien werden weiterhin nur auf deinem Mac gelesen.',
          },
          {
            q: 'Kann die Bibliothek Notizen oder Mail lesen?',
            a: 'Nicht direkt. Exportiere eine Notiz als PDF oder sichere eine E-Mail als formatierten oder reinen Text in einen Ordner, der in deiner Bibliothek ist.',
          },
        ],
      },
      meetings: {
        label: 'Meetings',
        metaTitle: 'Meetings offline aufnehmen und transkribieren am Mac — Witlet',
        description:
          'Nimm in Witlet für Mac ein Meeting auf und sieh die Wörter, während sie erkannt werden. Transkript und Notizen entstehen auf deinem Mac.',
        title: 'Ein Meeting aufnehmen und Notizen auf deinem Mac erhalten',
        intro:
          'Witlet nimmt ein Meeting oder eine Sprachnotiz über das Mikrofon auf und zeigt die Wörter, während sie erkannt werden. Wenn du stoppst, schreibt das Modell auf deinem Mac die Notizen. Aufnahme, Transkript und Notizen bleiben auf deinem Mac.',
        rows: [
          ['Startet mit', 'Ablage ▸ Neue Aufnahme oder Control-Befehl-R'],
          ['Nimmt auf', 'Das Mikrofon. Der Ton anderer Apps wird nicht aufgenommen.'],
          ['Transkript', 'Nur auf deinem Mac erkannt'],
          [
            'Notizen',
            'Zusammenfassung, Kernpunkte, Entscheidungen, Aufgaben zum Abhaken und offene Fragen, jeweils mit dem Zeitpunkt, zu dem es gesagt wurde',
          ],
          ['Export', 'Markdown, PDF oder reiner Text oder „Notizen kopieren“'],
          ['Platzbedarf', 'Etwa 30 MB pro Stunde'],
          ['Löschen', 'Nur die Aufnahme oder das ganze Meeting'],
          ['Sprache', 'Vor dem Start gewählt, mit der Taste neben „Neue Aufnahme“. Jede wird einmal geladen.'],
          ['Berechtigungen', 'macOS fragt beim ersten Mal nach dem Mikrofon'],
        ],
        steps: [
          'Wähle die Sprache des Meetings mit der Taste neben „Neue Aufnahme“. Wähle dann Ablage ▸ Neue Aufnahme oder drücke Control-Befehl-R, und erlaube das Mikrofon, wenn macOS beim ersten Mal fragt.',
          'Sprecht. Die Wörter erscheinen, während sie erkannt werden, und du kannst jederzeit pausieren.',
          'Drücke noch einmal Control-Befehl-R, um zu stoppen. Das Modell, das dein Chat verwendet, schreibt dann die Notizen.',
          'Klicke in den Notizen oder im Transkript auf eine Zeit, um die Aufnahme ab dort abzuspielen. Die Notizen können falsch sein: Prüfe sie und bearbeite, was nicht stimmt.',
          'Exportiere das Meeting, oder wähle „Zu diesem Meeting fragen“, um im Chat danach zu fragen.',
        ],
        faq: [
          {
            q: 'Kann Witlet beide Seiten eines Anrufs aufnehmen?',
            a: 'Es nimmt nur auf, was das Mikrofon hört. Gib den Anruf über die Lautsprecher deines Mac wieder, dann hört es beide Seiten. Mit Kopfhörern bist nur du zu hören.',
          },
          {
            q: 'Brauche ich eine Erlaubnis, um andere aufzunehmen?',
            a: 'Je nachdem, wo du bist, müssen andere der Aufnahme zustimmen. Witlet erinnert dich bei der ersten Aufnahme daran.',
          },
          {
            q: 'Wird die Aufnahme irgendwohin gesendet?',
            a: 'Nein. Die Sprache wird auf deinem Mac erkannt, und die Notizen werden dort geschrieben. Nur die Sprache, die du wählst, wird einmal geladen.',
          },
          {
            q: 'Was, wenn Witlet während der Aufnahme beendet wird?',
            a: 'Nur die letzten Augenblicke gehen verloren. Wenn du „Meetings“ das nächste Mal öffnest, ist die Aufnahme als wiederhergestellt aufgeführt, und mit „Aufnahme transkribieren“ entsteht ihr Transkript neu.',
          },
        ],
      },
      shortcuts: {
        label: 'Kurzbefehle, Spotlight und Siri',
        metaTitle: 'Offline-KI in Kurzbefehlen, Spotlight und Siri am Mac — Witlet',
        description:
          'Nutze Witlet in der App „Kurzbefehle“ auf dem Mac: Fragen stellen, Text zusammenfassen, zu Dateien fragen. Auch in Spotlight und mit Siri.',
        title: 'Witlet in Kurzbefehlen, Spotlight und Siri verwenden',
        intro:
          'Witlet bringt eigene Aktionen in die App „Kurzbefehle“ mit. So kann ein Kurzbefehl das Modell auf deinem Mac fragen und die Antwort im nächsten Schritt verwenden. Einige davon gibt es auch in Spotlight und mit Siri, ganz ohne eigenen Kurzbefehl.',
        rows: [
          ['Witlet fragen', 'Stellt eine Frage, auf Wunsch mit einem Assistenten und etwas Text'],
          ['Schnellaktion ausführen', 'Zusammenfassen, Erklären, Kernpunkte oder Antwort entwerfen, für einen Text'],
          ['Witlet zu Dateien fragen', 'Bis zu 3 Dokumente und eine Frage, oder eine Zusammenfassung, wenn du die Frage leer lässt'],
          ['Außerdem in Kurzbefehlen', '„Quick Ask öffnen“, „Neuer Chat“ und „Aufnahme starten“'],
          ['In Spotlight und Siri', '„Witlet fragen“, „Schnellaktion ausführen“, „Quick Ask öffnen“ und „Aufnahme starten“'],
          ['Länge einer Antwort', 'Bis zu etwa 2.000 Zeichen'],
          ['Antworten entstehen', 'Nur auf deinem Mac'],
        ],
        steps: [
          'Öffne die App „Kurzbefehle“ und erstelle einen neuen Kurzbefehl.',
          'Suche unter den Aktionen nach Witlet und füge eine hinzu, zum Beispiel „Witlet fragen“.',
          'Schreib die Frage, oder verwende Text aus einer früheren Aktion. Wähle einen Assistenten, wenn du möchtest.',
          'Füge eine Aktion hinzu, die mit der Antwort weiterarbeitet und sie zum Beispiel in die Zwischenablage kopiert, und führe den Kurzbefehl aus.',
          'Um ohne Kurzbefehl zu fragen, tippe „Witlet fragen“ in Spotlight oder sag es zu Siri.',
        ],
        faq: [
          {
            q: 'Muss Witlet geöffnet sein?',
            a: 'Nein. „Witlet fragen“, „Schnellaktion ausführen“ und „Witlet zu Dateien fragen“ laufen, ohne das Fenster von Witlet zu öffnen, auch wenn Witlet nicht läuft. Die Einrichtung muss abgeschlossen und ein Modell geladen sein.',
          },
          {
            q: 'Was, wenn Witlet gerade eine Antwort schreibt?',
            a: 'Der Kurzbefehl wartet bis zu einer Minute. Er unterbricht nie eine Antwort im Chat oder in Quick Ask.',
          },
          {
            q: 'Was passiert, wenn etwas nicht klappt?',
            a: 'Der Kurzbefehl sagt in einfachen Worten, was los ist, zum Beispiel wenn das Modell fehlt, der Speicher knapp ist oder eine Datei nicht gelesen werden kann.',
          },
        ],
      },
      export: {
        label: 'Teilen und exportieren',
        metaTitle: 'KI-Chat als Markdown, PDF oder Text exportieren — Witlet',
        description:
          'Sichere oder teile einen Witlet-Chat als reinen Text, Markdown oder PDF mit Seitenumbrüchen, oder exportiere alle Chats in eine Datei. Alles auf dem Mac.',
        title: 'Einen Chat als Markdown, PDF oder reinen Text exportieren',
        intro:
          'Witlet teilt oder exportiert einen Chat nur, wenn du es willst. Wähle reinen Text, Markdown oder PDF für einen Chat, oder sichere alle Chats in einer Datei.',
        rows: [
          ['Formate', 'Reiner Text, Markdown und PDF'],
          ['Kurzbefehl', 'Umschalt-Befehl-E exportiert den Chat als Markdown'],
          ['Ein Export enthält', 'Titel, Modell, Datumsangaben und Anzahl der Nachrichten'],
          ['Markdown', 'YAML-Front-Matter und, wenn du es wählst, Bilder in der Datei'],
          [
            'PDF',
            'Mit Seitenumbrüchen (Letter oder A4, je nach Region), formatierten Antworten, eingefärbtem Code, Bildern und Seitenzahlen',
          ],
          ['Alles auf einmal', 'Ablage ▸ Alle Chats exportieren sichert alle Chats in einer .witletexport-Datei'],
        ],
        steps: [
          'Öffne den Chat, den du behalten möchtest.',
          'Klicke in der Symbolleiste auf die Taste „Teilen“ oder wähle Chat ▸ Chat exportieren.',
          'Wähle reinen Text, Markdown oder PDF und dann, wo du sichern oder mit wem du teilen möchtest.',
          'Für eine Kopie von allem wählst du Ablage ▸ Alle Chats exportieren.',
        ],
        faq: [
          {
            q: 'Wohin geht ein exportierter Chat?',
            a: 'Beim Exportieren wird eine Datei an dem Ort gesichert, den du wählst. Beim Teilen geht der Chat an die App oder Person, die du im Teilen-Menü von macOS auswählst. Witlet erhält weder das eine noch das andere.',
          },
          {
            q: 'Kann ich exportieren, während eine Antwort geschrieben wird?',
            a: 'Warte, bis die Antwort fertig ist. Dann lässt sich der Chat exportieren.',
          },
          {
            q: 'Kann ich ein Backup aller Chats anlegen?',
            a: 'Ja. Ablage ▸ Alle Chats exportieren sichert alle Chats mit ihren Bildern und dem Text ihrer Dokumente in einer Datei.',
          },
        ],
      },
      assistants: {
        label: 'Eigene Assistenten',
        metaTitle: 'Eigenen Offline-KI-Assistenten erstellen am Mac — Witlet',
        description:
          'Erstelle in Witlet für Mac beliebig viele Assistenten mit Namen, Symbol und eigenen Anweisungen. Sie laufen auf deinem Mac mit jedem geladenen Modell.',
        title: 'Einen eigenen Assistenten in Witlet erstellen',
        intro:
          'Neben den sechs integrierten Assistenten kannst du in Witlet eigene erstellen. Gib einem Assistenten einen Namen, ein Symbol und Anweisungen und wähle ihn für einen Chat. Witlet ergänzt deine Anweisungen immer um seine Sicherheitshinweise.',
        rows: [
          ['Wie viele', 'So viele du möchtest'],
          ['Jeder hat', 'Einen Namen, ein Symbol und deine eigenen Anweisungen'],
          ['Wo', 'Einstellungen ▸ Assistenten oder „Neuer Assistent“ im Chat'],
          ['Einen wählen', 'Die Assistententaste in der Symbolleiste eines neuen Chats oder Wahl-Befehl-A'],
          ['Ausgangspunkt', 'Jeder Assistent, auch ein integrierter, lässt sich duplizieren'],
          ['Immer ergänzt', 'Die Sicherheitshinweise von Witlet'],
          ['Weitergeben', 'Als kleine .witletassistant-Datei, über die Taste ⋯ in Einstellungen ▸ Assistenten'],
        ],
        steps: [
          'Öffne Witlet ▸ Einstellungen ▸ Assistenten und wähle „Neuer Assistent“.',
          'Gib ihm einen Namen und ein Symbol und schreib auf, was er tun soll.',
          'Beginne einen neuen Chat, klicke in der Symbolleiste auf die Assistententaste und wähle ihn aus.',
          'Die erste Nachricht legt den Assistenten für diesen Chat fest. Er wird außerdem zum Standard für neue Chats und Quick Ask.',
        ],
        faq: [
          {
            q: 'Was passiert mit Chats, wenn ich einen Assistenten bearbeite oder lösche?',
            a: 'Wenn du einen Assistenten bearbeitest, ändern sich seine nächsten Antworten in jedem Chat, der ihn verwendet. Wenn du einen löschst, bleiben seine Chats erhalten und antworten dann mit dem Standardassistenten.',
          },
          {
            q: 'Kann ich mit einem integrierten Assistenten anfangen?',
            a: 'Ja. Dupliziere einen der sechs integrierten Assistenten und ändere die Kopie.',
          },
          {
            q: 'Verlassen meine Anweisungen meinen Mac?',
            a: 'Nein. Assistenten werden zusammen mit deinen Chats auf deinem Mac gespeichert. Einer verlässt ihn nur, wenn du ihn teilst oder exportierst.',
          },
          {
            q: 'Kann ich einen Assistenten mit jemandem teilen?',
            a: 'Ja. Klicke in Einstellungen ▸ Assistenten neben dem Assistenten auf die Taste ⋯ und wähle „Teilen“ oder „Exportieren“. Die Datei enthält nur Namen, Symbol und Anweisungen. Wer sie in Witlet öffnet, sieht das alles zuerst, und hinzugefügt wird der Assistent erst mit einem Klick auf „Assistenten hinzufügen“.',
          },
        ],
      },
      projects: {
        label: 'Projekte',
        metaTitle: 'KI-Chats am Mac in Projekten ordnen — Witlet',
        description:
          'Halte zusammengehörige Witlet-Chats in Projekten beisammen: benannte Ordner in der Seitenleiste mit eigenem Symbol und, wenn du magst, eigenem Assistenten.',
        title: 'Chats in Projekten ordnen',
        intro:
          'Ein Projekt ist ein benannter Ordner in der Seitenleiste von Witlet für Chats, die zusammengehören. Es steht zwischen deinen angehefteten Chats und den nach Datum sortierten und kann einen eigenen Assistenten für neue Chats haben.',
        rows: [
          ['Ein Projekt hat', 'Einen Namen, ein Symbol und, wenn du magst, den Assistenten, mit dem seine neuen Chats beginnen'],
          ['Eines erstellen', '„Neues Projekt“ (Control-Befehl-N) oder die Ordnertaste in der Seitenleiste'],
          [
            'Einen Chat bewegen',
            '„In Projekt bewegen“ im Menü des Chats (Wahl-Befehl-P), oder zieh ihn auf ein Projekt',
          ],
          ['Widerrufen', 'Jedes Bewegen lässt sich widerrufen'],
          ['Löschen', 'Behalte die Chats des Projekts oder lösche sie mit'],
        ],
        steps: [
          'Drücke Control-Befehl-N oder klicke in der Seitenleiste auf die Ordnertaste.',
          'Gib dem Projekt einen Namen und ein Symbol. Wähle einen Assistenten für seine neuen Chats, wenn du einen möchtest.',
          'Zieh Chats auf das Projekt oder verwende „In Projekt bewegen“ im Menü eines Chats.',
          'Beginne einen Chat im Projekt mit der Plustaste in seiner Kopfzeile.',
        ],
        faq: [
          {
            q: 'Was passiert mit den Chats, wenn ich ein Projekt lösche?',
            a: 'Das entscheidest du. Lösche das Projekt und behalte seine Chats, was sich widerrufen lässt, oder lösche die Chats mit.',
          },
          {
            q: 'Findet die Suche auch Chats in einem Projekt?',
            a: 'Ja. Die Suche klappt Projekte mit Treffern auf, und der Name eines Projekts findet alle seine Chats.',
          },
          {
            q: 'Verlieren angeheftete oder archivierte Chats ihr Projekt?',
            a: 'Nein. Angeheftete und archivierte Chats behalten ihr Projekt.',
          },
        ],
      },
      offline: {
        label: 'Offline und privat',
        metaTitle: 'Offline-KI-Chat für Mac, läuft auch im Flugmodus — Witlet',
        description:
          'Nach einem Modell-Download chattet Witlet auf deinem Mac ohne Internet. Chats, Dokumente, Bilder und Diktate bleiben auf deinem Mac. Kein Account.',
        title: 'KI-Chat, der offline auf deinem Mac funktioniert',
        intro:
          'Witlet lädt ein KI-Modell einmal herunter und führt es dann auf deinem Mac aus. Schalte den Flugmodus ein, und der Chat antwortet weiter. Deine Chats, Dokumente, Bilder und Diktate bleiben auf deinem Mac, und es gibt keinen Account.',
        rows: [
          ['Chat', 'Läuft auf deinem Mac, auch im Flugmodus'],
          ['Account', 'Keiner'],
          ['Bleibt auf deinem Mac', 'Chats, Dokumente, Bilder, Text aus anderen Apps und Diktate'],
          [
            'Nutzt das Netzwerk für',
            'Den Download des gewählten Modells und höchstens einmal am Tag eine kleine signierte Modellliste sowie „Hilfe & Support“, wenn du es nutzt',
          ],
          ['Modelle stammen von', 'Hugging Face, auf eine feste Version festgelegt und nach dem Download geprüft'],
          [
            'Alles löschen',
            'Einstellungen ▸ Allgemein ▸ Alle Daten löschen. Dabei wird angeboten, zuerst deine Chats zu exportieren.',
          ],
        ],
        steps: [
          'Lade Witlet aus dem Mac App Store und schließe die Einrichtung ab. Dabei wird ein Modell heruntergeladen.',
          'Schalte WLAN aus oder den Flugmodus ein.',
          'Chatte weiter. Im Chat steht „Offline, nichts verlässt deinen Mac“.',
        ],
        faq: [
          {
            q: 'Wann nutzt Witlet das Internet?',
            a: 'Um ein Modell herunterzuladen, das du gewählt hast, und höchstens einmal am Tag, falls du online bist, um eine kleine signierte Modellliste abzurufen. Diese Anfrage sendet nichts über dich oder deinen Mac. Links zur Datenschutzrichtlinie, zu den Nutzungsbedingungen und zur Support-Seite werden in deinem Browser geöffnet. „Hilfe & Support“ geht online, sobald du es öffnest, um deine Meldung zu senden und Antworten abzurufen.',
          },
          {
            q: 'Was ist der Unterschied zu einem Online-Chatbot?',
            a: 'Ein Online-Chatbot läuft auf fremden Computern, was du tippst, verlässt also deinen Mac. Witlet führt das Modell auf deinem Mac aus, und nach dem Download funktioniert es ohne Verbindung.',
          },
          {
            q: 'Wo werden meine Chats aufbewahrt?',
            a: 'Auf deinem Mac, in der App. Sie werden nicht hochgeladen und von Witlet nicht synchronisiert. Wenn du einen Chat löschst, wird er aus der App entfernt.',
          },
        ],
      },
    },
  },
};
