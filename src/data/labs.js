export const LAB_PROJECTS = [
  {
    id: 'isobar-no-good-news',
    featured: true,
    shortTitle: 'ISOBAR × NGN',
    badge: 'In Development',
    title: 'ISOBAR × No Good News',
    subtitle: 'Media Sentiment Audit → Contextual News Platform',
    status: { label: 'In Development', tone: 'amber' },
    accent: '#0f766e',
    tagline:
      'Born as a live audit of media pessimism across 60+ newsrooms — evolving into a calm global news reader with 3D geographic context.',
    summary:
      'What started as a playful experiment asking whether the news is really all bad grew into a full autonomous news pipeline. Today it powers two connected apps: No Good News measures headline tone and surfaces constructive breakthroughs, while ISOBAR turns the same global feed into calm three-part briefings, multi-day Storylines, and a live 3D World Map.',
    storyArc: [
      {
        step: '01',
        label: 'The Spark · No Good News',
        text: 'Built an autonomous RSS and clustering pipeline across 60+ global outlets to test a hunch: how negative is the daily news cycle, and what constructive stories get buried underneath it?'
      },
      {
        step: '02',
        label: 'The Exploration · Beyond Sentiment',
        text: 'Scoring headlines revealed a deeper problem — readers don’t just want happier news, they want stripped-back context, regional blindspots, and how a story actually unfolded over time.'
      },
      {
        step: '03',
        label: 'Where It Stands · ISOBAR (In Dev)',
        text: 'ISOBAR layers calm What / Why / Next briefings, multi-day Storyline constellations, and a WebGL 3D globe directly on top of that feed engine. Still actively in development as we refine ranking, archives, and mobile UX.'
      }
    ],
    highlights: ['60+ Global Newsrooms', '3D WebGL Globe', 'Storyline Arcs', 'Sentiment Audit'],
    coverImage: '/assets/labs/isobar-globe.jpg',
    coverPosition: '62% 45%',
    hoverImages: [
      '/assets/labs/isobar-globe.jpg',
      '/assets/labs/isobar-stories.jpg',
      '/assets/labs/isobar-storylines.jpg',
      '/assets/labs/nogoodnews-dashboard.jpg'
    ],
    media: [
      {
        type: 'image',
        label: '3D World Map',
        src: '/assets/labs/isobar-globe.jpg',
        caption: 'Live WebGL 3D pinpoint globe clustering regional coverage and surfacing global reporting blindspots.'
      },
      {
        type: 'image',
        label: 'Stories Desk',
        src: '/assets/labs/isobar-stories.jpg',
        caption: 'ISOBAR Stories Desk — calm three-part briefings synthesized from 60+ global newsrooms without sensationalist clickbait.'
      },
      {
        type: 'image',
        label: 'Storylines',
        src: '/assets/labs/isobar-storylines.jpg',
        caption: 'Multi-day Storyline arcs tracking how major international developments connect and shift over time.'
      },
      {
        type: 'image',
        label: 'Origin: No Good News',
        src: '/assets/labs/nogoodnews-dashboard.jpg',
        caption: 'Where it began — No Good News auditing daily headline negativity and outlet clashes alongside a "Some Good News" filter.'
      }
    ],
    links: [
      { label: 'ISOBAR', url: 'https://isobarnews.netlify.app', primary: true },
      { label: 'No Good News', url: 'https://caiolaborda.github.io/vibe-o-meter/', primary: false }
    ]
  },
  {
    id: 'space-golf',
    shortTitle: 'Space Golf',
    badge: 'Live',
    title: 'Space Golf',
    subtitle: 'Orbital Gravity Arcade Game',
    status: { label: 'Live Demo', tone: 'emerald' },
    accent: '#6366f1',
    tagline:
      'Custom vanilla-JS orbital physics arcade game with serverless WebRTC multiplayer and procedural audio.',
    summary:
      'Built to push vanilla JavaScript and HTML5 Canvas without heavy game engines — featuring custom 2D orbital gravity physics, peer-to-peer WebRTC multiplayer, reactive procedural audio, and an Android build via Capacitor.',
    storyArc: [
      {
        step: '01',
        label: 'The Challenge',
        text: 'Build a tactile, zero-framework physics arcade game that runs smoothly anywhere and supports live peer-to-peer matches without a game server.'
      },
      {
        step: '02',
        label: 'Shipped',
        text: 'Playable directly in the browser with custom gravity wells, real-time WebRTC rooms, and synthesized impact audio.'
      }
    ],
    highlights: ['Custom 2D Physics', 'WebRTC Multiplayer', 'Procedural Audio', 'HTML5 Canvas'],
    coverImage: '/assets/labs/spacegolf-gameplay.jpg',
    coverPosition: 'center center',
    previewVideoUrl: '/assets/labs/spacegolf-preview.mp4',
    hoverImages: ['/assets/labs/spacegolf-gameplay.jpg', '/assets/labs/spacegolf-title.jpg'],
    media: [
      {
        type: 'video',
        label: 'Gameplay Clip',
        src: '/assets/labs/spacegolf-preview.mp4',
        poster: '/assets/labs/spacegolf-gameplay.jpg',
        caption: 'Live orbital golf physics — curving shots around moving planetary gravity wells.'
      },
      {
        type: 'image',
        label: 'Orbital Course',
        src: '/assets/labs/spacegolf-gameplay.jpg',
        caption: 'In-game HTML5 Canvas physics with custom gravity trajectories and reactive audio.'
      },
      {
        type: 'image',
        label: 'Title Screen',
        src: '/assets/labs/spacegolf-title.jpg',
        caption: 'Space Golf arcade menu featuring single-player courses, WebRTC multiplayer, and leaderboard.'
      }
    ],
    links: [{ label: 'Play Live', url: 'https://spacegolf.lol/', primary: true }]
  },
  {
    id: 'geopin',
    shortTitle: 'GeoPin',
    badge: 'Live',
    title: 'GeoPin',
    subtitle: 'Pinpoint Geography Challenge',
    status: { label: 'Live Demo', tone: 'emerald' },
    accent: '#059669',
    tagline:
      'Fast-paced geography guessing game challenging you to pinpoint locations across the globe.',
    summary:
      'A crisp, instant-play web geography game built for rapid rounds and tight feedback loops — drop your pin, score by distance accuracy, and chase higher streaks across global landmarks and regions.',
    storyArc: [
      {
        step: '01',
        label: 'The Idea',
        text: 'Strip geography guessing down to a clean, fast-loading daily play loop with zero friction on desktop or mobile.'
      },
      {
        step: '02',
        label: 'Shipped',
        text: 'Live on the web with responsive map interactions, instant round scoring, and replayable sessions.'
      }
    ],
    highlights: ['Interactive Map Game', 'Instant Scoring', 'Mobile Friendly'],
    coverImage: '/assets/screenshots/geopin_3.png',
    coverPosition: 'center 25%',
    hoverImages: [
      '/assets/screenshots/geopin_3.png',
      '/assets/screenshots/geopin_2.png',
      '/assets/screenshots/geopin_1.png'
    ],
    media: [
      {
        type: 'image',
        label: 'Score Breakdown',
        src: '/assets/screenshots/geopin_3.png',
        caption: 'Distance calculation and streak tracking after every pinpoint round.'
      },
      {
        type: 'image',
        label: 'Pinpoint Map',
        src: '/assets/screenshots/geopin_2.png',
        caption: 'Interactive world map pin placement with responsive mobile and desktop zoom.'
      },
      {
        type: 'image',
        label: 'Round Setup',
        src: '/assets/screenshots/geopin_1.png',
        caption: 'Fast, lightweight interface built for instant rounds without clutter or sign-up walls.'
      }
    ],
    links: [{ label: 'Play Live', url: 'https://geopin.netlify.app/', primary: true }]
  },
  {
    id: 'cytolab',
    shortTitle: 'CYTOLAB',
    badge: 'Prototype',
    title: 'CYTOLAB',
    subtitle: 'Optical Specimen & Evolution Sandbox',
    status: { label: 'Early Prototype', tone: 'violet' },
    accent: '#7c3aed',
    tagline:
      'A simulated optical microscope where neural-net microbes forage, mutate, and branch into species — early work in progress.',
    summary:
      'A zero-dependency artificial-life sandbox styled like a precision laboratory microscope. Tiny organisms driven by evolvable neural networks swim, compete for nutrients, and diverge into tracked phylogenetic clades at up to 50× time-warp.',
    storyArc: [
      {
        step: '01',
        label: 'The Concept',
        text: 'Explore emergent behavior and natural selection visually — letting small neural genomes adapt to barriers, toxins, and nutrient gradients in real time.'
      },
      {
        step: '02',
        label: 'Instrument Optics',
        text: 'Switch between brightfield, phase-contrast, darkfield, and chemical condensers, drop agar or UV mutagen zones, and inspect branching cladograms.'
      },
      {
        step: '03',
        label: 'Early Prototype',
        text: 'Still very much incomplete — currently tuning speciation stability, neural-brain inspection views, and chamber presets before opening a public build.'
      }
    ],
    highlights: ['Evolvable Neural Brains', 'Live Cladogram Tree', '4 Microscope Optics', 'Zero Dependencies'],
    coverImage: '/assets/labs/cytolab-brightfield.jpg',
    coverPosition: 'center center',
    previewVideoUrl: '/assets/labs/cytolab-preview.mp4',
    hoverImages: ['/assets/labs/cytolab-brightfield.jpg', '/assets/labs/cytolab-darkfield.jpg'],
    media: [
      {
        type: 'video',
        label: '5× Evolution Clip',
        src: '/assets/labs/cytolab-preview.mp4',
        poster: '/assets/labs/cytolab-brightfield.jpg',
        caption: 'Live optical chamber running at 5× speed as early lineages forage, reproduce, and fork into distinct clades.'
      },
      {
        type: 'image',
        label: 'Brightfield Lightbox',
        src: '/assets/labs/cytolab-brightfield.jpg',
        caption: 'Warm optical lightbox condenser with precision specimen tracking, nutrient pipettes, and UV mutagen tools.'
      },
      {
        type: 'image',
        label: 'Darkfield & Phylogeny',
        src: '/assets/labs/cytolab-darkfield.jpg',
        caption: 'Darkfield obsidian condenser paired with the live phylogenetic cladogram chronicle drawer.'
      }
    ],
    links: [],
    deployNote:
      'Early-stage local prototype — still incomplete and actively being refined before any public release.'
  },
  {
    id: 'kyma',
    shortTitle: 'KYMA',
    badge: 'Deploy Soon',
    title: 'KYMA',
    subtitle: 'Cymatic Sound Plate & Audio-Visual Instrument',
    status: { label: 'In Dev · Web Deploy Soon', tone: 'amber' },
    accent: '#d97706',
    tagline:
      '360,000+ GPU sand grains forming live Chladni geometric patterns in response to music — styled after classic Braun hardware.',
    summary:
      'An interactive sound-sculpture instrument running in WebGL2. KYMA analyzes beats, bass transients, and musical key in real time to solve 2D Chladni wave equations on the GPU — turning audio into tactile, touch-reactive geometry.',
    storyArc: [
      {
        step: '01',
        label: 'The Concept',
        text: 'Translate classic acoustic Chladni sand-plate physics and 1960s Dieter Rams hardware ergonomics into a live visual performance instrument.'
      },
      {
        step: '02',
        label: 'Tactile Sound Engine',
        text: 'Includes real-time BPM & key detection, multi-stem audio reactivity, touchable plate FX (dub echo, slip loop, nodal pinning), and six switchable exhibits.'
      },
      {
        step: '03',
        label: 'Current Status',
        text: 'Running locally with full 4-stem playback and 4K/60fps capture; packaging a lightweight public demo to deploy to Netlify soon.'
      }
    ],
    highlights: ['WebGL2 · 360K Particles', 'Real-Time DSP & BPM', 'Braun-Inspired UI', '6 Visual Exhibits'],
    coverImage: '/assets/labs/kyma-chladni.jpg',
    coverPosition: 'center center',
    previewVideoUrl: '/assets/labs/kyma-preview.mp4',
    hoverImages: ['/assets/labs/kyma-chladni.jpg', '/assets/labs/kyma-alt.jpg'],
    media: [
      {
        type: 'video',
        label: 'Live Motion Clip',
        src: '/assets/labs/kyma-preview.mp4',
        poster: '/assets/labs/kyma-chladni.jpg',
        caption: 'Real-time GPU particle simulation solving 2D Chladni wave equations directly from audio transients.'
      },
      {
        type: 'image',
        label: 'Chladni Sound Plate',
        src: '/assets/labs/kyma-chladni.jpg',
        caption: 'Anodized plate & tactile hardware interface with BPM comb lock, stem isolators, and nodal pattern presets.'
      },
      {
        type: 'image',
        label: 'Air-Band Nodal Mode',
        src: '/assets/labs/kyma-alt.jpg',
        caption: 'Isolated upper-frequency nodal lattice with switchable stem filters and minimal studio controls.'
      }
    ],
    links: [],
    deployNote:
      'Public web demo heading to Netlify soon — preview clip and captures above are recorded directly from the live local instrument.'
  },
  {
    id: 'bonsai-av',
    shortTitle: 'Bonsai AV',
    badge: 'In-House',
    title: 'Bonsai AV',
    subtitle: 'Live Production & Stage Engineering Toolkit',
    status: { label: 'In-House Tool', tone: 'slate' },
    accent: '#0ea5e9',
    tagline:
      'Browser-based AV bench built for live events — screen calibration, acoustic lip-sync, UK RF coordination, and crew show control.',
    summary:
      'Built to run our own conferences, broadcasts, and live productions without juggling a dozen single-purpose utilities. Bonsai AV bundles stage display calibration, real-time audio RTA & lip-sync diagnostics, UK Ofcom wireless RF planning, 1080p broadcast overlays, and a synced crew show room into one dark-mode web workstation.',
    storyArc: [
      {
        step: '01',
        label: 'The Need',
        text: 'Live events meant jumping between mismatched test generators, RF spreadsheets, USB capture checks, and ad-hoc file sharing under show pressure.'
      },
      {
        step: '02',
        label: 'What It Packs',
        text: 'Unifies dual-display calibration canvases, real-time acoustic RTA & A/V sync testing, UK Ofcom wireless mic RF coordination, stream diagnostics, and crew cue/drop rooms.'
      },
      {
        step: '03',
        label: 'How We Use It',
        text: 'Used internally on Bonsai Media live productions and conference gigs — kept private for studio and crew workflows rather than published as a public app.'
      }
    ],
    highlights: ['Stage Calibration', 'Acoustic RTA & Sync', 'UK Ofcom RF', '1080p GFX & Crew Room'],
    coverImage: '/assets/labs/av-screens.jpg',
    coverPosition: 'center top',
    hoverImages: [
      '/assets/labs/av-screens.jpg',
      '/assets/labs/av-rf.jpg',
      '/assets/labs/av-audio.jpg'
    ],
    media: [
      {
        type: 'image',
        label: 'Stage & Screens',
        src: '/assets/labs/av-screens.jpg',
        caption: 'Dual-display holding canvases, live test patterns, and conference break countdowns for stage screens.'
      },
      {
        type: 'image',
        label: 'UK RF Coordinator',
        src: '/assets/labs/av-rf.jpg',
        caption: 'Ofcom UK Channel 38 & PMSE wireless microphone frequency coordination and RTL-SDR walk-test scanner.'
      },
      {
        type: 'image',
        label: 'Audio & Lip-Sync Lab',
        src: '/assets/labs/av-audio.jpg',
        caption: 'Live 31-band acoustic RTA, feedback ring-out detector, impulse RT60 decay, and A/V lip-sync analyzer.'
      }
    ],
    links: [],
    deployNote:
      'Internal production toolkit built for Bonsai Media live gigs and crew workflows — not publicly linked.'
  },
  {
    id: 'aeroglider-3d',
    shortTitle: 'AeroGlider 3D',
    badge: 'Live',
    title: 'AeroGlider 3D',
    subtitle: 'Real-Map Soaring Flight Simulator',
    status: { label: 'Live Demo', tone: 'emerald' },
    accent: '#0284c7',
    tagline:
      'Pick anywhere on Earth — Rio, the Alps, or Ben Nevis — and ride live-wind thermals in a browser-based Three.js glider.',
    summary:
      'A zero-install 3D soaring simulator that streams real-world satellite terrain and live Open-Meteo wind data directly into the browser. Choose a glider airframe, spawn anywhere on the planet, and hunt ridge lift alongside AI soaring pilots.',
    storyArc: [
      {
        step: '01',
        label: 'The Concept',
        text: 'Combine real elevation maps and live meteorological wind vectors into an instant-play browser flight sim with believable ridge lift and thermal physics.'
      },
      {
        step: '02',
        label: 'Built In',
        text: 'Custom Three.js aerodynamic loop, real satellite & contour map themes, variometer audio cues, XC race gates, and autonomous NPC gliders.'
      }
    ],
    highlights: ['Three.js 3D Engine', 'Live Wind Telemetry', 'Real Satellite Terrain', 'XC Tasks & AI Pilots'],
    coverImage: '/assets/labs/aeroglider-flight.jpg',
    coverPosition: 'center 42%',
    hoverImages: ['/assets/labs/aeroglider-flight.jpg', '/assets/labs/aeroglider-hangar.jpg'],
    media: [
      {
        type: 'image',
        label: 'In-Flight Soaring',
        src: '/assets/labs/aeroglider-flight.jpg',
        caption: 'Real-time 3D flight over streamed terrain with variometer telemetry, ghost replay, and live ridge winds.'
      },
      {
        type: 'image',
        label: 'Global Launchpad',
        src: '/assets/labs/aeroglider-hangar.jpg',
        caption: 'Instant launchpad letting pilots drop into famous ridges worldwide or search any custom coordinates on Earth.'
      }
    ],
    links: [{ label: 'Fly Live', url: 'https://glider-game.netlify.app', primary: true }]
  }
];
