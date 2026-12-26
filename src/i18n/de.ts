/** German strings (source language). Copy ported verbatim from the design template; additions are marked. */
import type { Platform } from '../config';

export type Status = 'ok' | 'unk' | 'down';

export interface LiftExample {
  status: Status;
  state: string;
  where: string;
  when: string;
}

export interface FormItem {
  status: Status;
  title: string;
  text: string;
}

export interface PlaceRow {
  title: string;
  text: string;
  platforms: Platform[];
}

export interface LessonCard {
  fi: string;
  gloss: string;
  status: Status;
  use: string;
}

export interface StoreLabel {
  small: string;
  strong: string;
}

const de = {
  meta: {
    title: 'Hissi – Aufzugstatus für Berlin, Brandenburg und Bahnhöfe der Deutschen Bahn',
    description:
      'Hissi sagt dir, ob der Aufzug fährt, bevor du an der Haltestelle stehst. Für iPhone, Apple Watch und Android.',
    ogAlt: 'Hissi – Stufenlos ankommen. Aufzüge an Bahnhöfen, live im Blick.',
  },
  nav: {
    skip: 'Zum Inhalt springen',
    brand: 'Hissi, zum Anfang',
    /** Shown on this language's pages, in the *other* language. */
    switchText: 'EN',
    switchLabel: 'Switch to English',
    legalNav: 'Rechtliches und Hilfe',
    /** Header call to action once a store link exists; links to the roof. */
    get: 'App laden',
  },
  platforms: { ios: 'iOS', android: 'Android' } satisfies Record<Platform, string>,
  platformsLabel: 'Verfügbar auf',
  status: { ok: 'Läuft', unk: 'Unbekannt', down: 'Gestört' } satisfies Record<Status, string>,
  eg: {
    num: 'EG',
    tag: 'Erdgeschoss',
    h1: { lead: 'Der Aufzug ist ', strike: 'kaputt', mid: '. ', hl: 'Das weißt du jetzt vorher.' },
    intro:
      'Du stehst am Bahnsteig, mit Rollstuhl, Kinderwagen oder dem Koffer, der sich nach Ziegelsteinen anfühlt. Und da hängt der Zettel: „Außer Betrieb“. Hissi sagt dir das schon zu Hause.',
    chipsLabel: 'Plattformen',
    chips: ['iPhone', 'Apple Watch', 'Android', 'kostenlos'],
    lift: {
      call: 'Aufzug rufen',
      callAgain: 'Nächster Aufzug',
      caption: 'Probier’s aus. Beispiele, keine echten Meldungen.',
      /** Toggle for the chime that plays when the doors open. */
      sound: 'Ton',
      /** Live-region announcement; placeholders are replaced by the script. */
      announce: 'Tür offen. {where}: {state}, {when}.',
      examples: [
        { status: 'ok', state: 'Läuft', where: 'Alexanderplatz, U2 zur Straße', when: 'seit 3 Tagen' },
        { status: 'down', state: 'Gestört', where: 'Hauptbahnhof, Gleis 5/6', when: 'seit 07:40' },
        { status: 'unk', state: 'Unbekannt', where: 'Warschauer Straße, Brücke', when: 'keine aktuelle Meldung' },
        { status: 'ok', state: 'Läuft', where: 'Ostkreuz, Ringbahn Gleis 11', when: 'seit 12 Tagen' },
      ] as LiftExample[],
    },
  },
  forms: {
    num: '1',
    tag: 'Formenlehre',
    h2: 'Drei Formen. Mehr musst du nicht lernen.',
    intro:
      'Farbe allein reicht nicht, das wissen alle mit Rot-Grün-Schwäche. Deshalb hat jeder Status bei Hissi eine eigene Form und steht immer als Wort daneben.',
    items: [
      { status: 'ok', title: 'Kreis heißt läuft.', text: 'Alles rund. Der Betreiber meldet den Aufzug in Betrieb. Fahr los.' },
      { status: 'unk', title: 'Quadrat heißt unbekannt.', text: 'Eckig, weil keiner Genaues weiß. Keine aktuelle Meldung, also Plan B einpacken.' },
      { status: 'down', title: 'Kreuz heißt gestört.', text: 'Da geht gerade nichts. Meistens mit Uhrzeit, damit du weißt, wie lange schon.' },
    ] as FormItem[],
    // added, verbatim from the store listing
    honesty: 'Liefert eine Quelle keinen Status, zeigt Hissi „Status unbekannt“ – niemals ein falsches „in Betrieb“.',
  },
  everywhere: {
    num: '2',
    tag: 'Überall',
    h2: 'Da, wo du sowieso hinschaust.',
    rows: [
      // edited: "Komplikationen" and "Live-Aktivität" are Apple terms, explained inline (WCAG 3.1.3)
      {
        title: 'Auf dem Handgelenk',
        text: 'Apple Watch mit eigener App und Komplikationen, den kleinen Anzeigen auf dem Zifferblatt. Ein Blick am Bahnsteig, und das Handy bleibt in der Tasche.',
        platforms: ['ios'],
      },
      {
        title: 'Auf dem Sperr- und Startbildschirm',
        text: 'Widgets für deine Favoriten. Dazu eine Live-Aktivität, wenn du einen bestimmten Aufzug unterwegs im Auge behalten willst: Sie liegt auf dem Sperrbildschirm und aktualisiert sich von selbst. Auf Android melden sich stattdessen Störungsalarme.',
        platforms: ['ios', 'android'],
      },
      {
        title: 'Im Ohr',
        text: 'Frag Siri. Die Antwort kommt, ohne dass du auf irgendetwas tippen musst.',
        platforms: ['ios'],
      },
      {
        title: 'Auf der Karte',
        text: 'Alle Aufzüge in deiner Nähe. Dein Standort bleibt dabei auf deinem Gerät.',
        platforms: ['ios', 'android'],
      },
      {
        title: 'Auf all deinen Geräten',
        text: 'Favoriten einmal anlegen, per iCloud auf iPhone und Watch. Auf Android bleiben sie lokal.',
        platforms: ['ios', 'android'],
      },
    ] as PlaceRow[],
    screens: {
      label: 'Bildschirmfotos',
      /** The screenshots show the German interface. */
      favorites: 'iPhone: Favoritenliste mit drei Aufzügen, Status als Form und Wort.',
      search: 'iPhone: Suche nach Stationen, Treffer nach Region, Station und Netz gruppiert.',
      nearby: 'iPhone: Stationen in der Nähe mit Entfernung und Aufzugstatus.',
      watch: 'Apple Watch: Favoritenliste mit Status.',
      android: 'Android: Favoritenliste im dunklen Design.',
    },
  },
  privacy: {
    num: '3',
    tag: 'Datenschutz',
    h2: 'Was Hissi über dich weiß:',
    answer: 'Nichts.',
    chipsLabel: 'Was Hissi nicht hat',
    chips: ['kein Konto', 'keine Werbung', 'keine Analyse', 'Standort bleibt auf dem Gerät'],
    note: {
      lead: 'Die Aufzugsmeldungen kommen von den Verkehrsbetrieben, über ',
      link: 'accessibility.cloud',
      tail: '. Wie frisch ein Status ist, liegt beim Betreiber. Hissi zeigt dir deshalb immer, seit wann eine Meldung gilt.',
    },
    // added
    maps: 'Karten kommen von Apple Karten, auf Android vom Google Maps SDK – die Anfrage trägt die Koordinaten der Station, nicht deine.',
    more: 'Ganze Datenschutzerklärung',
  },
  finnish: {
    num: '4',
    tag: 'Sprachkurs',
    h2: 'Warum „Hissi“? Weil das Finnisch für Aufzug ist.',
    pron: { word: 'hissi', ipa: '[ˈhisːi]', text: ' Zwei Silben, das s schön lang.' },
    cards: [
      { fi: 'Hissi toimii.', gloss: 'Der Aufzug funktioniert.', status: 'ok', use: 'Der Satz, den du hören willst.' },
      { fi: 'Hissi tulee.', gloss: 'Der Aufzug kommt.', status: 'unk', use: 'Irgendwann jedenfalls.' },
      { fi: 'Hissi on rikki.', gloss: 'Der Aufzug ist kaputt.', status: 'down', use: 'Den kennst du jetzt vorher.' },
    ] as LessonCard[],
  },
  roof: {
    num: 'D',
    tag: 'Dach',
    h2: 'Endstation. Bitte alle aussteigen.',
    // added, verbatim from the store listing
    audience: 'Gedacht für alle, die auf Aufzüge angewiesen sind – ob mit Rollstuhl, Rollator, Kinderwagen oder schwerem Gepäck.',
    storesLabel: 'Verfügbarkeit',
    stores: {
      soon: {
        ios: { small: 'Bald im', strong: 'App Store' },
        android: { small: 'Bald bei', strong: 'Google Play' },
      } satisfies Record<Platform, StoreLabel>,
      badgeAlt: {
        ios: 'Laden im App Store',
        android: 'Jetzt bei Google Play',
      } satisfies Record<Platform, string>,
      /** Shown while a platform has no public link yet. */
      mail: { text: 'Du willst vorab testen? ', link: 'Schreib mir eine Mail', subject: 'Hissi testen' },
    },
    copyright: '© 2026 a11yland. Gebaut für alle, die nicht die Treppe nehmen können.',
    links: { news: 'News', support: 'Support', privacy: 'Datenschutz', legal: 'Impressum', accessibility: 'Barrierefreiheit', github: 'GitHub' },
  },
  // added
  news: {
    title: 'News',
    description: 'Was ist neu in Hissi für iOS und Android: alle Versionen im Überblick.',
    tag: 'Aushang',
    h1: 'Was ist neu',
    intro: 'Alle Versionen von Hissi für iOS und Android, die neueste zuerst.',
    versionsLabel: 'Versionen',
    /** Label of the teaser on the landing page. */
    teaserLabel: 'Neu',
  },
  support: {
    title: 'Support',
    description: 'Fragen, Fehler, Download: so erreichst du Hissi.',
    tag: 'Hilfe',
    h1: 'Support',
    issues: {
      h2: 'Fragen und Fehler',
      text: 'Am besten als Issue auf GitHub. Es gibt eine Stelle für beide Apps. Hilfreich sind die App (iOS oder Android), App-Version, Version des Betriebssystems und Gerät.',
      link: 'Issues für Hissi auf GitHub',
    },
    mail: {
      h2: 'E-Mail',
      text: 'Oder direkt per Mail. Hissi ist ein Ein-Personen-Projekt, ich antworte, so schnell ich kann.',
    },
    website: {
      h2: 'Website und Barrierefreiheit',
      text: 'Ein Fehler oder eine Barriere auf hissi.app? Schreib eine Mail, dafür brauchst du kein Konto. Oder melde es als Issue für die Website.',
      statement: 'Erklärung zur Barrierefreiheit',
      link: 'Issues für die Website auf GitHub',
    },
    android: {
      h2: 'Bekanntes Problem: Alarme auf Android',
      text: 'Manche Android-Geräte beenden Hissi im Hintergrund. Dann kommen keine Störungsalarme mehr.',
      link: 'Anleitung für dein Gerät',
    },
    download: { h2: 'Hissi laden', text: 'Hissi gibt es im App Store und bei Google Play.' },
    privacy: {
      h2: 'Datenschutz',
      text: 'Hissi braucht kein Konto und sammelt keine Daten. Favoriten liegen auf deinem Gerät, dein Standort verlässt das Gerät nicht.',
      link: 'Datenschutzerklärung',
    },
    source: {
      h2: 'Datenquelle',
      text: 'Die Aufzugsdaten stammen von accessibility.cloud, einem Projekt des gemeinnützigen Sozialhelden e.V. Die Namen und Orte der Stationen kommen von DELFI e.V. über gtfs.de und von der VBB Verkehrsverbund Berlin-Brandenburg GmbH, beide unter der Lizenz CC BY. Liefert eine Quelle keinen Status, zeigt Hissi „Status unbekannt“ – niemals ein falsches „in Betrieb“.',
    },
  },
  androidBackground: {
    title: 'Android: Alarme bleiben aus',
    description: 'Manche Android-Geräte beenden Hissi im Hintergrund. So kommen Störungsalarme trotzdem an.',
    tag: 'Bekanntes Problem',
    h1: 'Android: Alarme bleiben aus',
    intro: 'Manche Android-Geräte beenden Apps im Hintergrund. Dann prüft Hissi deine Aufzüge nicht mehr. Du bekommst keinen Alarm, und die Widgets bleiben stehen.',
    what: {
      h2: 'Was passieren kann',
      text: [
        'Hissi prüft deine Favoriten etwa alle 30 Minuten. Das läuft im Hintergrund, auch wenn die App zu ist.',
        'Einige Hersteller stoppen das, um Akku zu sparen. Oft passiert es, wenn du Hissi aus der Liste der letzten Apps wischst. Oder wenn du das Gerät neu startest.',
        'Hissi kann das nicht selbst ändern. Die App sieht auch nicht, ob die Einstellung stimmt.',
      ],
    },
    signs: {
      h2: 'Woran du es merkst',
      items: [
        'Ein Favorit fällt aus, aber du bekommst keinen Alarm.',
        'Das Widget zeigt lange denselben Stand.',
        'Öffnest du Hissi, läuft alles wieder. Aber nur bis zum nächsten Mal.',
      ],
    },
    fix: {
      h2: 'Was du tun kannst',
      text: [
        'Erlaube Hissi, von selbst zu starten und im Hintergrund zu laufen. Wie das geht, hängt vom Hersteller ab. Die Schritte für dein Gerät stehen unten.',
        'In Hissi führt „App-Infos öffnen“ zur passenden Seite in den Einstellungen.',
      ],
      note: 'Die Namen der Menüs können je nach Gerät und Version anders lauten. Ich konnte nicht jedes Gerät selbst prüfen. Stimmt ein Schritt nicht?',
      link: 'Schreib mir',
    },
    /** One entry per id in `androidFamilies` (src/config.ts), same order. */
    families: [
      {
        h2: 'Xiaomi, Redmi und POCO',
        steps: [
          'Öffne die App-Infos von Hissi.',
          'Schalte den Autostart ein.',
          'Öffne den Punkt zum Energiesparen. Wähle dort die Stufe ohne Beschränkungen.',
        ],
      },
      {
        h2: 'Huawei und Honor',
        steps: [
          'Öffne die Einstellungen, dann den Akku, dann den App-Start.',
          'Schalte bei Hissi die automatische Verwaltung aus.',
          'Lass die drei Schalter an: von selbst starten, durch andere Apps starten, im Hintergrund laufen.',
        ],
      },
      {
        h2: 'Oppo, OnePlus und Realme',
        steps: [
          'Öffne die App-Infos von Hissi.',
          'Öffne den Punkt zum Akkuverbrauch.',
          'Erlaube den automatischen Start und die Aktivität im Hintergrund.',
        ],
      },
      {
        h2: 'Vivo und iQOO',
        steps: [
          'Öffne die App-Infos von Hissi.',
          'Erlaube den Autostart. Er steht oft bei den Berechtigungen.',
          'Erlaube beim Akku den hohen Verbrauch im Hintergrund.',
        ],
      },
      {
        h2: 'Tecno, Infinix und itel',
        steps: [
          'Öffne die App-Infos von Hissi.',
          'Erlaube den Autostart.',
          'Nimm Hissi von der Akku-Optimierung aus.',
        ],
      },
    ],
    tips: {
      h2: 'Das hilft auch',
      items: [
        'Wische Hissi nicht aus der Liste der letzten Apps.',
        'Öffne Hissi einmal, wenn du das Gerät neu gestartet hast.',
      ],
    },
    other: {
      h2: 'Samsung, Pixel, Motorola und andere',
      text: 'Hier musst du nichts tun. Kommen Alarme spät? Dann nimm Hissi von der Akku-Optimierung aus. Hissi zeigt dir dazu einen Hinweis.',
    },
    back: 'Zum Support',
  },
  legal: {
    updated: 'Stand',
    seeAlso: 'Siehe auch',
    home: 'Zur Startseite',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    tag: 'Zwischengeschoss',
    h1: 'Diese Etage gibt es nicht.',
    text: 'Hier hält der Aufzug nicht. Zurück ins Erdgeschoss:',
    home: 'Zur Startseite',
  },
};

export default de;
export type Strings = typeof de;
