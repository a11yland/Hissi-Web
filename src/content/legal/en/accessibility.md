---
title: Accessibility
description: How accessible hissi.app is, what is still missing and how to report a barrier.
tagline: Accessibility statement for hissi.app
locale: en
pageKey: accessibility
updated: 2026-12-26
---

Hissi is made for people who cannot take the stairs. So this website should work for everyone too. This page says what we aim for, what has been checked and what is still missing. It covers the website hissi.app, not the apps.

## Our goal

The website should meet WCAG 2.2 at level AA. These are the common rules for accessible websites around the world. Where we can, we also meet the stricter level AAA.

No outside body has checked the website yet. Everything on this page comes from our own tests.

## What the website does today

- You can use everything with a keyboard. The first link jumps straight to the content.
- The focus is always easy to see.
- There is a light and a dark color scheme. Text has high contrast in both.
- The status of an elevator is never shown by color alone. It always has a shape and a word as well.
- The pages fit narrow screens. You can zoom them to 200 %.
- If your device asks for less motion, nothing on the page moves.
- All content can be read without JavaScript.
- Links and buttons outside of running text are at least 44 pixels high.

## What has been checked

- **October 2026:** all pages with the tool axe-core, light and dark, wide and narrow. It found no errors. Also a keyboard walk in Chrome, run by a script.
- **November 2026:** the home page and the news page again with axe-core. It found no errors.
- **December 2026:** all pages again with axe-core. It found no errors. This check now runs by itself with every change. Also checked by hand that the header does not cover an element that has the focus.

## Known barriers

- **Screen readers.** The website has not been tested with a screen reader yet. We plan to use VoiceOver with Safari and NVDA with Firefox.
- **High contrast on Windows.** We only tried this mode in Chrome's emulation, not on a real device.
- **Keyboard.** The walk was only run by a script in Chrome. Nobody has done it by hand in Firefox or Safari yet.
- **New pages.** The Android guide and this page are new. Nobody has checked by hand yet whether they can be zoomed and used with a keyboard.
- **Space between paragraphs.** On the legal pages it is smaller than level AAA asks for. You can make it larger with your own text spacing settings.

## Report a barrier

Are you stuck on this website? Then please tell us.

- **By e-mail:** <Kobe24LAL@gmx.de>. You need no account for that.
- **As an issue on GitHub:** <https://github.com/a11yland/Hissi-Web/issues>. You need a GitHub account for that.

These details help us: the address of the page, what you tried to do and what happened. Also your device, your browser and your assistive technology, such as a screen reader.

Hissi is a one-person project. We answer as fast as we can. Barriers that make a task impossible come before new features.

For problems in the apps, see the support page.
