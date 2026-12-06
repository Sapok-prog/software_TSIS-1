(function (P) {
  'use strict';
  P.locales.en = {
    meta: { title: 'Amina’s portfolio — from requirement to launch' },
    ui: {
      skip: 'Skip to content', menu: 'Menu', langLabel: 'Language', navLabel: 'Main navigation',
      all: 'All', filterReq: 'Filter requirements', copy: 'Copy contact', copied: 'Copied! ✨',
      copyFail: 'Couldn’t copy — select the text and copy it by hand.',
      source: 'Source', owner: 'Owner', via: 'Uploaded by', watch: 'Watch on YouTube', tracesTo: 'Traces to', priority: 'Priority'
    },
    nav: { home: 'Home', about: 'About me', education: 'Education', journey: 'Developer journey', kpop: 'K-pop', food: 'Food', dance: 'Dance', gaming: 'Gaming', contacts: 'Contacts' },
    hero: {
      hi: 'Hi, I’m', name: 'Altynbek Amina', role: 'KBTU student · future Java developer',
      tagline: 'I build step by step and keep the receipts — from the first requirement to launch day.',
      ctaJourney: 'See my journey', ctaContact: 'Say hi', photoAlt: 'Portrait of Altynbek Amina'
    },
    about: {
      text: 'I study Information Systems at KBTU and I’m growing into a Java developer. I like clear requirements, tidy structure, and being able to explain why something was built the way it was.',
      skillsTitle: 'Skills', skills: ['OOP', 'Databases', 'Spring Framework', 'Java', 'SQL / Databases'],
      goalTitle: 'Career goal', goal: 'Java Developer at a bank in Kazakhstan'
    },
    edu: {
      schoolTitle: 'School', school: 'Lyceum No. 146', uniTitle: 'University', uni: 'KBTU — Kazakh-British Technical University',
      facultyTitle: 'Faculty', faculty: 'SITE', programTitle: 'Program', program: 'Information Systems', years: '2024–2028',
      subjectsTitle: 'Subjects', subjects: ['OOP', 'Databases', 'Spring Framework']
    },
    journey: { intro: 'This site is also my engineering notebook: every requirement links to a story, a backlog item, a design choice and a check.' },
    req: {
      title: 'Requirements analysis', audienceTitle: 'Who it’s for',
      audience: [
        ['Recruiters and technical leads', 'Judge skills, stack and projects fast; view a CV or open profile links.'],
        ['Instructors and reviewers', 'Check traceability from requirement to launch, documentation quality and rubric fit.'],
        ['Peers and collaborators', 'Explore design approaches, swap experience, discuss study or research projects.']
      ],
      scopeTitle: 'Scope', inTitle: 'In scope',
      scopeIn: ['Profile, education, developer journey, traceability and contacts', 'Interests: K-pop, food, dance, gaming', 'English, Kazakh and Russian on desktop (1280px+) and mobile (360px+)', 'Mapping of requirements, stories, backlog, iterations, privacy rules and media inventory'],
      outTitle: 'Out of scope',
      scopeOut: ['Backend server, database, accounts, authentication', 'Payments, billing, shopping carts', 'CMS with an admin dashboard, or analytics that collect personal data'],
      constraintsTitle: 'Constraints',
      constraints: ['Cyrillic and Kazakh letters (ә і ң ғ ү ұ қ ө һ) must render cleanly, with no overflow when text length changes between EN, KK and RU', 'One source of truth for all three languages, checked at 360px, 768px and 1280px+'],
      risksTitle: 'Risks and how we handle them',
      risks: [
        ['Translation drift', 'Keep copy in key-based dictionaries and review EN, KK and RU together.'],
        ['Layout breaks on longer strings', 'Flexible grid and flexbox, no fixed heights on text, test the language toggle at 360px.'],
        ['Incomplete traceability', 'Map every FR and NFR to a story, criterion, backlog item, decision and check.'],
        ['Deployment or caching issues', 'Verify files before publishing; test in a private window.']
      ],
      listTitle: 'Numbered requirements', fr: 'Functional', nfr: 'Non-functional',
      frItems: [
        'Switch the whole site between KK, RU and EN in one click.',
        'Remember the chosen language after a reload.',
        'Move smoothly between sections with the desktop bar or mobile menu.',
        'Show audience, goals, scope, constraints, risks, exclusions and requirements.',
        'Show the engineering stages and how requirements map to implementation and checks.',
        'Show background, skills and journey; open external links safely.',
        'Copy contact details with confirmation, or follow external links.',
        'Filter or expand details so the first view stays calm.'
      ],
      nfrItems: [
        'Responsive from mobile to desktop with no horizontal overflow.',
        'Usable and accessible: semantic HTML, keyboard order, touch targets, contrast.',
        'Privacy: no unnecessary visitor data, nothing shared with third parties.',
        'Security: safe outbound links (noopener noreferrer), no XSS.',
        'Performance: fast load, smooth switching and scrolling, no blocking bloat.',
        'Maintainability: modular markup, styles and KK/RU/EN keys.'
      ]
    },
    stories: {
      title: 'User stories and acceptance criteria', acLabel: 'Acceptance criteria',
      items: ['Instant trilingual language switching', 'Persistent language preference', 'Responsive navigation on any device', 'Inspect the requirements analysis', 'End-to-end workflow traceability', 'Showcase and safe contact actions'],
      ac: [
        'Given any section, when I click KK, RU or EN, then navigation, headings, cards and documentation update without a reload.',
        'Given Kazakh is active, when ә, і, ң, ғ, ү, ұ, қ, ө, һ appear, then every glyph is clear with no horizontal overflow.',
        'Given I picked KK or RU, when I reload, then the site opens in that language from localStorage, with no personal data collected.',
        'Given a desktop screen (1280px+), when I click a nav link, then the page scrolls smoothly to the section.',
        'Given a 360px screen, when I pick a section in the mobile menu, then the menu closes, the page moves there and nothing scrolls sideways.',
        'Given the requirements section, when I read it in any language, then all 8 FR, 6 NFR and the scope appear with the same IDs.',
        'Given the workflow section, when I filter or expand a stage, then its requirement IDs, decisions and checks show clearly.',
        'Given I press copy, when copying succeeds, then the value is copied and a confirmation appears in the active language.',
        'Given an external link opening in a new tab, when it renders, then it carries rel="noopener noreferrer".'
      ]
    },
    backlog: {
      title: 'Backlog and iterations',
      iterations: ['Iteration 1 — structure, dictionary, responsive layout', 'Iteration 2 — persistence, traceability, polish'],
      items: ['Instant trilingual switching', 'Responsive desktop and mobile navigation', 'Requirements analysis display', 'Language preference in localStorage', 'Workflow traceability with filter and expand', 'Showcase, copy feedback, focus states, safe links']
    },
    stages: {
      title: 'Engineering workflow', chipsLabel: 'Filter by stage', decisionLabel: 'What happens', verifyLabel: 'How it’s checked', refsLabel: 'Related IDs',
      items: {
        requirements: { n: 'Requirements analysis', d: 'Audience, goals, scope, constraints, risks and 14 numbered requirements.', v: 'Check that IDs FR-01–08 and NFR-01–06 match in all three languages.' },
        design: { n: 'Software design', d: 'One page with key-based EN/KK/RU dictionaries, kept apart from markup, styles and behavior.', v: 'Check that every language has exactly the same keys.' },
        coding: { n: 'Coding', d: 'Semantic HTML, modular CSS and small JavaScript modules, built in two iterations.', v: 'Check each backlog item against its acceptance criteria.' },
        testing: { n: 'Testing', d: 'Language toggle, navigation, copy and links tried on mobile, tablet and desktop.', v: 'Check 360px, 768px and 1280px+ for overflow and Kazakh glyphs.' },
        review: { n: 'Review', d: 'A privacy and copyright pass over every photo, link and credit.', v: 'Check the Public / Private / Omitted lists before publishing.' },
        launch: { n: 'Launch', d: 'Publish the final files.', v: 'Open the site in a private window to rule out caching problems.' }
      }
    },
    dataset: {
      title: 'Content and privacy', publicTitle: 'Public', privateTitle: 'Private', omittedTitle: 'Omitted',
      public: ['Name, role, school and university, subjects, career goal', 'Hobbies and interests (K-pop, Chapagetti, Buldak Carbonara, story-driven games, Kuplinov’s Let’s Plays, the Twinkle dance group — no other members named)', 'Portrait photo (owned by the author, approved for display)', 'External links and game key art, with credits'],
      private: ['Telegram handle of the third party who sent the dance photos — not published without permission'],
      omitted: ['Group dance photos dance-1.jpg and dance-2.jpg until everyone shown and the photographer agree', 'Unpublished LinkedIn URL and local audio files', 'Home address, phone number, national or student ID, personal email, passwords']
    },
    privacyRisks: {
      title: 'Ethical and privacy risks',
      items: [
        ['Oversharing', 'No sensitive identifiers or unconsented photos; dance photos stay omitted until everyone agrees.'],
        ['Copyright', 'No copyrighted audio or video is hosted here; music is linked externally and game art is credited.'],
        ['False claims', 'Pending items are marked as pending; no exaggerated skills or finished work.'],
        ['Bias in generated text', 'A neutral, clear tone kept consistent in EN, KK and RU.'],
        ['Account security', 'Strong passwords and 2FA, no secrets in source control, safe external links.']
      ]
    },
    decisions: {
      title: 'Design decisions and trade-offs',
      items: [
        ['One page with dictionaries, not a page per language', 'One layout is easier to maintain and the language survives a reload; the cost is making CSS cope with different text lengths.'],
        ['External links and placeholders, not bundled media', 'Avoids copyright, privacy and broken-link risks; the cost is relying on outside links and visible “coming soon” notes.']
      ]
    },
    reuse: { title: 'Reused components', items: ['Browser APIs: localStorage, Clipboard, DOM and CSS (open web standards)', 'Unicode symbols such as 🎓 and 💗 from system fonts', 'YouTube links and game key art — referenced and credited, not hosted'] },
    kpop: { intro: 'The songs on repeat. Each opens on YouTube in a new tab.', noFile: 'Audio file is not added yet — listen on YouTube' },
    food: { intro: 'Comfort noodles, hot and cheesy.', chapagetti: 'Chapagetti', chapaText: 'Korean black-bean noodles — my cozy classic.', buldak: 'Buldak Carbonara', buldakText: 'Spicy-creamy fire noodles; best with something cold to drink.' },
    dance: { text: 'I used to dance in the Twinkle (Z1) group.', photoSoon: 'Dance photo coming soon', danceAlt: 'Placeholder where dance photos will appear', note: 'Photos will appear only after everyone shown and the photographer agree.' },
    gaming: { text: 'I love story-driven games, and I enjoy watching Kuplinov’s Let’s Plays.', artNote: 'Key art is credited and linked, not hosted on this site.' },
    contacts: { text: 'The safest way to reach me: copy my public contact and write to me.', valueLabel: 'Public contact', liNote: 'LinkedIn link will be added soon', note: 'No phone number or home address is published, on purpose.' },
    footer: { text: 'Made with 💗 by Altynbek Amina. Music © JYP Entertainment, HYBE / ADOR / Source Music. Game art © Rockstar Games, Capcom, Konami Digital Entertainment, Square Enix.' }
  };
})(window.Portfolio);
