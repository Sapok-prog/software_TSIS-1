/* Language-independent data: IDs, links and traceability maps. Text lives in en.js / kk.js / ru.js. */
(function (P) {
  'use strict';
  P.locales = {};
  P.content = {
    config: {
      storageKey: 'portfolio.lang',
      defaultLang: 'en',
      langs: ['en', 'kk', 'ru'],
      // TODO: replace with the public contact you are happy to share (never a phone or home address).
      contact: 'hello@example.com'
    },
    fr: ['FR-01', 'FR-02', 'FR-03', 'FR-04', 'FR-05', 'FR-06', 'FR-07', 'FR-08'],
    nfr: ['NFR-01', 'NFR-02', 'NFR-03', 'NFR-04', 'NFR-05', 'NFR-06'],
    trace: {
      'FR-01': ['US-01', 'BL-01'], 'FR-02': ['US-02', 'BL-04'], 'FR-03': ['US-03', 'BL-02'],
      'FR-04': ['US-04', 'BL-03'], 'FR-05': ['US-05', 'BL-05'], 'FR-06': ['US-06', 'BL-06'],
      'FR-07': ['US-06', 'BL-06'], 'FR-08': ['US-05', 'BL-05'],
      'NFR-01': ['US-01', 'US-03'], 'NFR-02': ['US-02', 'US-03', 'US-04', 'US-05'],
      'NFR-03': ['US-02'], 'NFR-04': ['US-06'], 'NFR-05': ['US-01'], 'NFR-06': ['US-04', 'US-05']
    },
    stories: [
      { id: 'US-01', refs: ['FR-01', 'NFR-01', 'NFR-05'], ac: ['AC-01', 'AC-02'] },
      { id: 'US-02', refs: ['FR-02', 'NFR-02', 'NFR-03'], ac: ['AC-03'] },
      { id: 'US-03', refs: ['FR-03', 'NFR-01', 'NFR-02'], ac: ['AC-04', 'AC-05'] },
      { id: 'US-04', refs: ['FR-04', 'NFR-02', 'NFR-06'], ac: ['AC-06'] },
      { id: 'US-05', refs: ['FR-05', 'FR-08', 'NFR-02', 'NFR-06'], ac: ['AC-07'] },
      { id: 'US-06', refs: ['FR-06', 'FR-07', 'NFR-04'], ac: ['AC-08', 'AC-09'] }
    ],
    backlog: [
      { id: 'BL-01', p: 'P1', us: 'US-01', iter: 0 }, { id: 'BL-02', p: 'P1', us: 'US-03', iter: 0 },
      { id: 'BL-03', p: 'P1', us: 'US-04', iter: 0 }, { id: 'BL-04', p: 'P2', us: 'US-02', iter: 1 },
      { id: 'BL-05', p: 'P2', us: 'US-05', iter: 1 }, { id: 'BL-06', p: 'P3', us: 'US-06', iter: 1 }
    ],
    stages: [
      { key: 'requirements', refs: ['FR-01…08', 'NFR-01…06'] },
      { key: 'design', refs: ['NFR-06', 'FR-01', 'FR-02'] },
      { key: 'coding', refs: ['BL-01…06'] },
      { key: 'testing', refs: ['AC-01…09', 'NFR-01'] },
      { key: 'review', refs: ['NFR-03', 'NFR-04'] },
      { key: 'launch', refs: ['NFR-05'] }
    ],
    tracks: [
      { title: 'TWICE — “Feel Special”', owner: 'JYP Entertainment', url: 'https://youtu.be/3ymwOvzhwHs?si=C5DRw5Ii2x1oLA86' },
      { title: 'NewJeans — “Cool With You”', owner: 'HYBE LABELS / ADOR', url: 'https://youtu.be/kKsivrgoyDw?si=F6K49QnZvKc8rqFX' },
      { title: 'LE SSERAFIM — “HOT” (English ver.)', owner: 'Source Music / HYBE', via: 'Lemonade', url: 'https://youtu.be/POJDE0yrd5M?si=EHpH6Vx6dSkZatfq' }
    ],
    games: [
      { title: 'Red Dead Redemption 2', owner: 'Rockstar Games', src: 'Variety', url: 'https://variety.com/wp-content/uploads/2018/10/red-dead-redemption-23.jpg' },
      { title: 'Resident Evil 2', owner: 'Capcom Co., Ltd.', src: 'residentevil.com', url: 'https://www.residentevil.com/switch2/en-asia/' },
      { title: 'Silent Hill 2', owner: 'Konami Digital Entertainment', src: 'Instagram', url: 'https://www.instagram.com/p/DSdE_WzCGO-/' },
      { title: 'Life is Strange: Arcadia Bay Collection', owner: 'Square Enix', src: 'Nintendo', url: 'https://www.nintendo.com/en-gb/Games/Nintendo-Switch-download-software/Life-is-Strange-Arcadia-Bay-Collection-1987415.html' }
    ]
  };
})(window.Portfolio = window.Portfolio || {});
