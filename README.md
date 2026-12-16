# IB Biology


**Live site:** https://bennyng1029.github.io/2028-IBBiology-HL/ (after GitHub Pages is enabled: Settings → Pages → Deploy from branch → `main` / root).

**What's inside:** 40 of 40 subtopics covering all of **Theme A (Unity and diversity)**, **Theme B (Form and function)**, **Theme C (Interaction and interdependence)**, and **Theme D (Continuity and change)** at SL and AHL, 449 sections (including 247 "Go deeper" boxes across Themes A–D), 784 original practice questions (228 difficulty-3 challenge level), 636 glossary terms with flashcards, 59 registered interactive models across 47 widget modules, and 14 guided Labs (from the Protein Lab to Metabolism, Signalling & Immunity, Ecosystems, Molecular Genetics, Cells & Water Potential, Organisms & Homeostasis, and Evolution & Climate). Every subtopic was checked against the IB guide's understandings and limits, including a "Beyond the syllabus" box listing extras you do not need.

A free, static, open-source study site for **IB Diploma Biology (Themes A–D)**, SL and AHL, for students sitting the **May 2028** exams. Syllabus: IB Biology guide, first assessment 2025.

- Languages: English (default), Japanese, Hong Kong Traditional Chinese, Korean (한국어). The language never switches automatically.
- Each subtopic: notes mapped to the guide's understanding statements, "Go deeper" boxes (worked examples, comparison tables, mark-scheme wording across Themes A–D), exam tips, key terms, common mistakes, a "Beyond the syllabus: you do NOT need to know" box, and a quiz.
- Guided **Labs** (menu: Labs): 14 step-by-step activities across Themes A–D with one interactive per step, including the Protein Lab (`B1.2`), Metabolism (`C1.1–C1.3`), Signalling & immunity (`C2.1–C3.2`), Ecosystems (`C4.1–C4.2`), Molecular genetics (`D1.1–D1.3`), Cells & water potential (`D2.1–D2.3`), Organisms & homeostasis (`D3.1–D3.3`), and Evolution & climate (`D4.1–D4.3`). Each topic page links to its related labs. Plus a Practice page, a Glossary and Flashcards (key terms of every topic, with Got it / Again tracking).
- No build step, no framework, no tracking. Progress is stored in your own browser.

## Sharing with classmates

Send the link: https://bennyng1029.github.io/2028-IBBiology-HL/ . The **Share** button (header, and footer) uses your phone's share sheet, or copies the link of the page you are on. Links to a topic (`#topic-c1-1`), a lab (`#lab-metabolism`) or a lab step (`#lab-protein-3`) open exactly there.

How to use it:
- On your first visit, choose **SL** or **HL**. SL hides AHL-only content. You can switch any time with the SL / SL + AHL button in the header (open the Menu on a phone).
- Choose English, 日本語, 中文 or 한국어 with the language list in the header. The site never switches language by itself.
- Your quiz progress is saved only in your own browser on this device. It does not sync to other devices, and clearing browser data resets it.
- It can also be opened straight from the downloaded files (`index.html`), with no server.

## Run locally

Open `index.html` in a browser. Everything loads through `<script>` tags, so it works from `file://`. For GitHub Pages, serve the repository root (a `.nojekyll` file is included).

## Structure

```
index.html                  page shell
assets/css/main.css         design system (token list at the top)
assets/js/core.js           IB global: registry, router, renderers, quiz engine
assets/js/ui-strings.js     interface labels in en / ja / zh / ko
assets/js/widgets/*.js      interactive widgets (IB.registerWidget)
content/labs/<id>.js        one guided lab per file (IB.registerLab)
assets/img/                 social preview (og.png) and 4-theme favicon
content/topics/<slug>.js    one subtopic per file (IB.registerTopic)
content/i18n/ko/*.js        lazy-loaded Korean translations (IB.addKo)
docs/                       syllabus and assessment research notes
SPEC.md                     the contract for content and widgets (read this first)
```

## Contribute

Read `SPEC.md` first. Rules in short: stay inside the IB guide, name the guide's examples, write plain English, provide full translations (`en`, `ja`, `zh` inline and `ko` via `content/i18n/ko/`), and write original questions (never paste real IB papers). Use only the CSS tokens listed at the top of `main.css` in widgets so light and dark themes work. Corrections are very welcome as issues or pull requests: https://github.com/bennyng1029/2028-IBBiology-HL

## Licences

- Code: MIT (see `LICENSE`).
- Content (text, questions, diagrams): CC BY-NC-SA 4.0.

## Disclaimer

This is an independent student project. It is **not affiliated with, endorsed by or sponsored by the International Baccalaureate Organization**. "IB" and "International Baccalaureate" are trademarks of their owner. Always check the official guide and your teacher.
