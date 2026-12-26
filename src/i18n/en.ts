/** English strings. Typed against the German source, so a missing key fails `astro check`. */
import type { Strings } from './de';

const en: Strings = {
  meta: {
    title: 'Hissi – Elevator status for Berlin, Brandenburg and Deutsche Bahn stations',
    description:
      'Hissi tells you whether the elevator is running before you are standing at the station. For iPhone, Apple Watch and Android.',
    ogAlt: 'Hissi – Arrive step-free. Station elevators, live at a glance.',
  },
  nav: {
    skip: 'Skip to content',
    brand: 'Hissi, back to the top',
    switchText: 'DE',
    switchLabel: 'Auf Deutsch wechseln',
    legalNav: 'Legal and help',
    get: 'Get the app',
  },
  platforms: { ios: 'iOS', android: 'Android' },
  platformsLabel: 'Available on',
  status: { ok: 'Running', unk: 'Unknown', down: 'Out of order' },
  eg: {
    num: 'G',
    tag: 'Ground floor',
    h1: { lead: 'The elevator is ', strike: 'broken', mid: '. ', hl: 'Now you know beforehand.' },
    intro:
      'You are on the platform with a wheelchair, a stroller or the suitcase that feels like it is full of bricks. And there is the sign: “Out of service”. Hissi tells you that while you are still at home.',
    chipsLabel: 'Platforms',
    chips: ['iPhone', 'Apple Watch', 'Android', 'free'],
    lift: {
      call: 'Call the elevator',
      callAgain: 'Next elevator',
      caption: 'Try it. Examples, not real reports.',
      sound: 'Sound',
      announce: 'Doors open. {where}: {state}, {when}.',
      examples: [
        { status: 'ok', state: 'Running', where: 'Alexanderplatz, U2 to street level', when: 'for 3 days' },
        { status: 'down', state: 'Out of order', where: 'Hauptbahnhof, platforms 5/6', when: 'since 07:40' },
        { status: 'unk', state: 'Unknown', where: 'Warschauer Straße, bridge', when: 'no current report' },
        { status: 'ok', state: 'Running', where: 'Ostkreuz, Ringbahn platform 11', when: 'for 12 days' },
      ],
    },
  },
  forms: {
    num: '1',
    tag: 'Shapes',
    h2: 'Three shapes. That is all you need to learn.',
    intro:
      'Colour alone is not enough, as anyone with red-green colour blindness knows. So every status in Hissi has its own shape, and the word always sits next to it.',
    items: [
      { status: 'ok', title: 'Circle means running.', text: 'All round. The operator reports the elevator in service. Off you go.' },
      { status: 'unk', title: 'Square means unknown.', text: 'Square, because nobody knows for sure. No current report, so pack a plan B.' },
      { status: 'down', title: 'Cross means out of order.', text: 'Nothing moving right now. Usually with a time, so you know for how long.' },
    ],
    honesty: 'If a source delivers no status, Hissi shows “Status unknown” – never a false “in service”.',
  },
  everywhere: {
    num: '2',
    tag: 'Everywhere',
    h2: 'Right where you already look.',
    rows: [
      {
        title: 'On your wrist',
        text: 'Apple Watch with its own app and complications, the small readouts on the watch face. One glance on the platform, and the phone stays in your pocket.',
        platforms: ['ios'],
      },
      {
        title: 'On the lock and home screen',
        text: 'Widgets for your favorites. Plus a Live Activity when you want to keep an eye on one particular elevator on the go: it sits on the lock screen and updates by itself. On Android, disruption alerts speak up instead.',
        platforms: ['ios', 'android'],
      },
      {
        title: 'In your ear',
        text: 'Ask Siri. The answer comes without tapping anything.',
        platforms: ['ios'],
      },
      {
        title: 'On the map',
        text: 'All elevators near you. Your location stays on your device.',
        platforms: ['ios', 'android'],
      },
      {
        title: 'On all your devices',
        text: 'Set favorites up once, synced via iCloud to iPhone and Watch. On Android they stay local.',
        platforms: ['ios', 'android'],
      },
    ],
    screens: {
      label: 'Screenshots (German interface)',
      favorites: 'iPhone: favorites list with three elevators, status as shape and word. German interface.',
      search: 'iPhone: station search, results grouped by region, station and network. German interface.',
      nearby: 'iPhone: nearby stations with distance and elevator status. German interface.',
      watch: 'Apple Watch: favorites list with status. German interface.',
      android: 'Android: favorites list in the dark theme. German interface.',
    },
  },
  privacy: {
    num: '3',
    tag: 'Privacy',
    h2: 'What Hissi knows about you:',
    answer: 'Nothing.',
    chipsLabel: 'What Hissi does not have',
    chips: ['no account', 'no ads', 'no analytics', 'location stays on the device'],
    note: {
      lead: 'The elevator reports come from the transit operators, via ',
      link: 'accessibility.cloud',
      tail: '. How fresh a status is depends on the operator, which is why Hissi always shows you since when a report applies.',
    },
    maps: 'Maps come from Apple Maps, on Android from the Google Maps SDK – the request carries the station’s coordinates, not yours.',
    more: 'Full privacy policy',
  },
  finnish: {
    num: '4',
    tag: 'Language lesson',
    h2: 'Why “Hissi”? Because it is Finnish for elevator.',
    pron: { word: 'hissi', ipa: '[ˈhisːi]', text: ' Two syllables, with a nice long s.' },
    cards: [
      { fi: 'Hissi toimii.', gloss: 'The elevator works.', status: 'ok', use: 'The sentence you want to hear.' },
      { fi: 'Hissi tulee.', gloss: 'The elevator is coming.', status: 'unk', use: 'Eventually, anyway.' },
      { fi: 'Hissi on rikki.', gloss: 'The elevator is broken.', status: 'down', use: 'Now you know that beforehand.' },
    ],
  },
  roof: {
    num: 'R',
    tag: 'Roof',
    h2: 'Last stop. Everybody off, please.',
    audience: 'Made for everyone who depends on elevators – with a wheelchair, a walker, a stroller or heavy luggage.',
    storesLabel: 'Availability',
    stores: {
      soon: {
        ios: { small: 'Soon on the', strong: 'App Store' },
        android: { small: 'Soon on', strong: 'Google Play' },
      },
      badgeAlt: {
        ios: 'Download on the App Store',
        android: 'Get it on Google Play',
      },
      mail: { text: 'Want to test before release? ', link: 'Send me an e-mail', subject: 'Testing Hissi' },
    },
    copyright: '© 2026 a11yland. Built for everyone who cannot take the stairs.',
    links: { news: 'News', support: 'Support', privacy: 'Privacy', legal: 'Legal notice', accessibility: 'Accessibility', github: 'GitHub' },
  },
  news: {
    title: 'News',
    description: 'What is new in Hissi for iOS and Android: every version at a glance.',
    tag: 'Notice board',
    h1: 'What’s new',
    intro: 'Every version of Hissi for iOS and Android, newest first.',
    versionsLabel: 'Versions',
    teaserLabel: 'New',
  },
  support: {
    title: 'Support',
    description: 'Questions, bugs, download: how to reach Hissi.',
    tag: 'Help',
    h1: 'Support',
    issues: {
      h2: 'Questions and bugs',
      text: 'Best as an issue on GitHub. There is one tracker for both apps. The app (iOS or Android), app version, operating-system version and device help.',
      link: 'Issues for Hissi on GitHub',
    },
    mail: {
      h2: 'E-mail',
      text: 'Or directly by e-mail. Hissi is a one-person project; I answer as fast as I can.',
    },
    website: {
      h2: 'Website and accessibility',
      text: 'A bug or a barrier on hissi.app? Send an e-mail, you need no account for that. Or report it as an issue for the website.',
      statement: 'Accessibility statement',
      link: 'Issues for the website on GitHub',
    },
    android: {
      h2: 'Known issue: alerts on Android',
      text: 'Some Android devices stop Hissi in the background. Then no disruption alerts arrive.',
      link: 'Guide for your device',
    },
    download: { h2: 'Get Hissi', text: 'Hissi is available on the App Store and Google Play.' },
    privacy: {
      h2: 'Privacy',
      text: 'Hissi needs no account and collects no data. Favorites stay on your device; your location never leaves the device.',
      link: 'Privacy policy',
    },
    source: {
      h2: 'Data source',
      text: 'Elevator data comes from accessibility.cloud, a project by the non-profit Sozialhelden e.V. Station names and locations come from DELFI e.V. via gtfs.de and from VBB Verkehrsverbund Berlin-Brandenburg GmbH, both under a CC BY license. If a source delivers no status, Hissi shows “Status unknown” – never a false “in service”.',
    },
  },
  androidBackground: {
    title: 'Android: alerts do not arrive',
    description: 'Some Android devices stop Hissi in the background. How disruption alerts still arrive.',
    tag: 'Known issue',
    h1: 'Android: alerts do not arrive',
    intro: 'Some Android devices stop apps in the background. Then Hissi no longer checks your elevators. You get no alert, and the widgets stand still.',
    what: {
      h2: 'What can happen',
      text: [
        'Hissi checks your favorites about every 30 minutes. This runs in the background, even when the app is closed.',
        'Some makers stop this to save battery. It often happens when you swipe Hissi out of the list of recent apps. Or when you restart the device.',
        'Hissi cannot change this itself. The app also cannot see whether the setting is right.',
      ],
    },
    signs: {
      h2: 'How you notice it',
      items: [
        'A favorite breaks down, but you get no alert.',
        'The widget shows the same state for a long time.',
        'When you open Hissi, all is well again. But only until the next time.',
      ],
    },
    fix: {
      h2: 'What you can do',
      text: [
        'Allow Hissi to start on its own and to run in the background. How to do that depends on the maker. The steps for your device are below.',
        'In Hissi, “Open App info” leads to the right page in the settings.',
      ],
      note: 'The names of the menus can differ by device and version. I could not check every device myself. Is a step wrong?',
      link: 'Write to me',
    },
    families: [
      {
        h2: 'Xiaomi, Redmi and POCO',
        steps: [
          'Open the App info of Hissi.',
          'Turn on autostart.',
          'Open the battery saver item. Choose the level with no limits.',
        ],
      },
      {
        h2: 'Huawei and Honor',
        steps: [
          'Open the settings, then battery, then app launch.',
          'Turn off “manage automatically” for Hissi.',
          'Leave the three switches on: start on its own, start by other apps, run in the background.',
        ],
      },
      {
        h2: 'Oppo, OnePlus and Realme',
        steps: [
          'Open the App info of Hissi.',
          'Open the battery usage item.',
          'Allow auto-launch and background activity.',
        ],
      },
      {
        h2: 'Vivo and iQOO',
        steps: [
          'Open the App info of Hissi.',
          'Allow autostart. It is often found under permissions.',
          'Under battery, allow high power use in the background.',
        ],
      },
      {
        h2: 'Tecno, Infinix and itel',
        steps: [
          'Open the App info of Hissi.',
          'Allow autostart.',
          'Take Hissi out of battery optimization.',
        ],
      },
    ],
    tips: {
      h2: 'This helps too',
      items: [
        'Do not swipe Hissi out of the list of recent apps.',
        'Open Hissi once after you restart the device.',
      ],
    },
    other: {
      h2: 'Samsung, Pixel, Motorola and others',
      text: 'You do not need to do anything here. Do alerts arrive late? Then take Hissi out of battery optimization. Hissi shows you a hint for that.',
    },
    back: 'To support',
  },
  legal: {
    updated: 'Last updated',
    seeAlso: 'See also',
    home: 'Back to the start page',
  },
  notFound: {
    title: 'Page not found',
    tag: 'Mezzanine',
    h1: 'This floor does not exist.',
    text: 'The elevator does not stop here. Back to the ground floor:',
    home: 'Back to the start page',
  },
};

export default en;
