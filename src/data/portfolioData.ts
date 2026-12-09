import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  settings: {
    artistName: 'Padraig Daly',
    roleTitle: '3D Artist',
    location: 'Dublin, Ireland',
    phone: '(083) 4575104',
    email: 'DeadBeatDesigns40@gmail.com',
    demoReelUrl: 'https://www.youtube.com/watch?v=v-DOMh96d3c',
    demoReelTitle: 'Padraig Daly — 3D Artist Demo Reel',
    blogspotUrl: 'https://deadbeatdesign40.blogspot.com/',
    heroHeadline: '3D worlds, creatures, and physical props crafted with precision.',
    heroIntro:
      "Welcome to my portfolio! I'm Padraig Daly, a passionate 3D designer, game developer, miniature sculptor, and prop designer based in Dublin, Ireland. With expertise in industry-standard tools like ZBrush, Unity, Substance Painter, and 3D printing, I specialize in creating visually captivating and immersive 3D worlds.",
    aboutImage: '',
    headScanEmbedUrl: 'https://sketchfab.com/models/1bcd892888704cce9fbbfa653391dc09/embed',
    headScanPageUrl:
      'https://sketchfab.com/3d-models/joe-head-raw-photogrammetry-scan-1bcd892888704cce9fbbfa653391dc09',
    socials: {
      artstation: 'https://www.artstation.com/misterjoe40',
      sketchfab: 'https://sketchfab.com/JoeDaly',
      youtube: 'https://www.youtube.com/@joedalydeadbeat',
      blogger: 'https://deadbeatdesign40.blogspot.com/',
      linkedin: 'https://www.linkedin.com/in/padraig-daly-462aa8139/',
      vimeo: 'https://vimeo.com/user2472782',
    },
  },
  gallery: [
    {
      id: 'cthulhu-tabletop-mini',
      title: 'Cthulhu — Tabletop Mini',
      category: 'characters',
      categoryLabel: 'Characters & Creatures',
      year: '2025',
      featured: true,
      span: 'wide',
      thumbnail: '',
      placeholderLabel: 'Cthulhu Tabletop Miniature — Sketchfab 3D',
      aspectRatioLabel: 'Interactive 3D',
      summary:
        'Tabletop miniature sculpt of H. P. Lovecraft’s cosmic entity Cthulhu — an octopus, dragon, and caricature of human form.',
      description:
        'Cthulhu is a cosmic entity created by writer H. P. Lovecraft and first introduced in the short story “The Call of Cthulhu”, published in the American pulp magazine Weird Tales in 1928. Considered a Great Old One within the pantheon of Lovecraftian cosmic entities, the creature has since been featured in numerous popular culture references. Lovecraft depicts Cthulhu as a gigantic entity worshipped by cultists. Cthulhu’s appearance is described as looking like an octopus, a dragon and a caricature of human form. Its name was given to the Lovecraft-inspired universe where it and its fellow entities existed, the Cthulhu Mythos.',
      software: ['ZBrush', 'Tabletop Mini', 'Sketchfab'],
      specs: [
        { label: 'Format', value: 'Tabletop Miniature Sculpt (.STL)' },
        { label: '3D Printable', value: 'Available on Cults3D' },
        { label: 'Artist', value: 'Padraig Daly (JoeDaly)' },
        { label: 'Inspection', value: 'Real-Time Sketchfab 3D' },
      ],
      isInteractive3D: true,
      sketchfabUrl: 'https://sketchfab.com/models/44ca031c7b674a20b65ac13d22dff3e7/embed',
      sketchfabPageUrl: 'https://sketchfab.com/3d-models/cthulhu-2-44ca031c7b674a20b65ac13d22dff3e7',
      externalUrl: 'https://cults3d.com/en/3d-model/game/cthulhu-joe3',
      externalLinkLabel: 'Download 3D Printable File on Cults3D',
      embedHtml: 'https://sketchfab.com/models/44ca031c7b674a20b65ac13d22dff3e7/embed',
    },
    {
      id: 'samurai-mask-men-yoroi',
      title: 'Samurai Mask',
      category: 'props',
      categoryLabel: 'Props & 3D Printing',
      year: '2025',
      featured: true,
      span: 'standard',
      thumbnail: '',
      placeholderLabel: 'Samurai Mask (Men-yoroi) — Sketchfab 3D',
      aspectRatioLabel: 'Interactive 3D',
      summary:
        'Men-yoroi face armor sculpt with fierce teeth, detachable nose detail, and a high-resolution 3D printable version available on Cults3D.',
      description:
        'Music “Itachi” (prod. Nxnja).\n\nThe men-yoroi, which covered all or part of the face, provided a way to secure the top-heavy kabuto (helmet). The Shinobi-no-o (chin cord) of the kabuto would be tied under the chin. Small hooks called ori-kugi or posts called odome located on various places would help secure the chin cord. The men-yoroi was constructed from iron, leather, or a combination of both. It had a lacquered or rusted type of finish and included a variety of facial details, such as a moustache, fierce teeth and a detachable nose. With the exception of the happuri, a men-yoroi had a small hole underneath the chin for sweat drainage.\n\nThere is a high-res 3D printable version of this model available on Cults3D.',
      software: ['ZBrush', '3D Printing', 'Sketchfab'],
      specs: [
        { label: 'Armor Type', value: 'Men-yoroi Face Mask' },
        { label: '3D Printable', value: 'High-Res Version on Cults3D' },
        { label: 'Music Credit', value: '“Itachi” (prod. Nxnja)' },
        { label: 'Inspection', value: 'Real-Time Sketchfab 3D' },
      ],
      isInteractive3D: true,
      sketchfabUrl: 'https://sketchfab.com/models/4b2a3883a4854f1aa99b32b911496653/embed',
      sketchfabPageUrl: 'https://sketchfab.com/3d-models/samurai-mask-4b2a3883a4854f1aa99b32b911496653',
      externalUrl: 'https://cults3d.com/en/3d-model/art/samurai-mask-joe3',
      externalLinkLabel: 'High-Res 3D Printable Version on Cults3D',
      embedHtml: 'https://sketchfab.com/models/4b2a3883a4854f1aa99b32b911496653/embed',
    },
    {
      id: 'royal-hospital-kilmainham',
      title: 'Royal Hospital Kilmainham, Dublin 8',
      category: 'environments',
      categoryLabel: 'Environments',
      year: '2025',
      featured: true,
      span: 'standard',
      thumbnail: '',
      placeholderLabel: 'Royal Hospital Kilmainham — Photogrammetry 3D',
      aspectRatioLabel: 'Interactive 3D',
      summary:
        'Photogrammetry 3D environment model capturing the historic Royal Hospital Kilmainham in Dublin 8.',
      description:
        'Photogrammetry 3D capture of the Royal Hospital Kilmainham, Dublin 8. Inspect the reconstructed architectural geometry and surface textures directly in real time via Sketchfab.',
      software: ['Photogrammetry', '3D Scan', 'Sketchfab'],
      specs: [
        { label: 'Technique', value: 'Photogrammetry Model' },
        { label: 'Location', value: 'Dublin 8, Ireland' },
        { label: 'Inspection', value: 'Real-Time Sketchfab 3D' },
      ],
      isInteractive3D: true,
      sketchfabUrl: 'https://sketchfab.com/models/c60c3c6f6a1343f0b729b4f4486c04f7/embed',
      sketchfabPageUrl:
        'https://sketchfab.com/3d-models/royal-hospital-kilmainham-dublin-8-c60c3c6f6a1343f0b729b4f4486c04f7',
      embedHtml: 'https://sketchfab.com/models/c60c3c6f6a1343f0b729b4f4486c04f7/embed',
    },
    {
      id: 'pendent-concept-theatre',
      title: 'Pendent Concept for Theatre Stage Play',
      category: 'props',
      categoryLabel: 'Props & 3D Printing',
      year: '2025',
      featured: true,
      span: 'wide',
      thumbnail: '',
      placeholderLabel: 'Pendent Concept — Multi-Material Silver & Brass 3D',
      aspectRatioLabel: 'Interactive 3D',
      summary:
        'A commissioned two-piece interlocking multi-material pendant (silver and brass) created for a theatre stage play in Limerick City.',
      description:
        'A commissioned piece for a stage play in Limerick City. Designed as a two-piece interlocking pendant crafted for multi-material presentation in silver and brass.',
      software: ['Prop Design', '3D Modeling', 'Sketchfab'],
      specs: [
        { label: 'Commission', value: 'Theatre Stage Play, Limerick City' },
        { label: 'Assembly', value: 'Two-Piece Interlocking' },
        { label: 'Materials', value: 'Multi-Material Silver & Brass' },
        { label: 'Inspection', value: 'Real-Time Sketchfab 3D' },
      ],
      isInteractive3D: true,
      sketchfabUrl: 'https://sketchfab.com/models/987ee9b641b84ef99dd459a3af6c2ac1/embed',
      sketchfabPageUrl:
        'https://sketchfab.com/3d-models/pendent-concept-987ee9b641b84ef99dd459a3af6c2ac1',
      embedHtml: 'https://sketchfab.com/models/987ee9b641b84ef99dd459a3af6c2ac1/embed',
    },
    {
      id: 'whispering-music-video',
      title: 'Whispering (ThroughTheNightToTheBlindEarsOfTheDawn)',
      category: 'animation',
      categoryLabel: 'Animations & Video',
      year: 'Music Video',
      featured: false,
      span: 'wide',
      thumbnail: '',
      placeholderLabel: 'Whispering — RealFlow & Cinema 4D One-Shot Music Video',
      aspectRatioLabel: '16:9 Vimeo',
      summary:
        'A continuous one-shot 3D fluid dynamics music video built in RealFlow and rendered in Cinema 4D across a home-built render farm of eight salvaged e-waste office PCs.',
      description:
        'Whispering (ThroughTheNightToTheBlindEarsOfTheDawn) is an unbroken, single-take animated music video built around RealFlow fluid dynamics simulations and rendered in Cinema 4D. Designed to move seamlessly in one continuous shot without a single edit cut, the piece translates the atmosphere and pacing of the music into evolving, kinetic liquid forms.\n\nTo handle the heavy fluid mesh caching, lighting, and frame-by-frame rendering demands of a continuous simulation, the entire video was rendered across a custom home-built render farm assembled from eight salvaged e-waste PCs rescued from an office refit—turning discarded office machines into a working multi-node Cinema 4D production pipeline.\n\nMusic: “Whispering (ThroughTheNightToTheBlindEarsOfTheDawn)” by J.C.Gori, P.Bernett & CaalamusOriente.',
      software: ['RealFlow', 'Cinema 4D', '8-PC DIY Render Farm'],
      specs: [
        { label: 'Format', value: 'One-Shot Animated Music Video' },
        { label: 'Simulation', value: 'RealFlow Fluid Dynamics' },
        { label: 'Rendering', value: 'Cinema 4D · 8 Salvaged Office PCs' },
        { label: 'Music', value: 'J.C.Gori, P.Bernett & CaalamusOriente' },
      ],
      isInteractive3D: false,
      embedHtml: 'https://player.vimeo.com/video/25417416?h=e48746eddb',
      videoUrl: 'https://player.vimeo.com/video/25417416?h=e48746eddb',
      externalUrl: 'https://soundcloud.com/caalamus/whispering',
      externalLinkLabel: 'Listen on SoundCloud',
    },
    {
      id: 'demo-reel-video',
      title: 'Padraig Daly — 3D Artist Demo Reel',
      category: 'animation',
      categoryLabel: 'Animations & Video',
      year: 'Showreel',
      featured: false,
      span: 'standard',
      thumbnail: '',
      placeholderLabel: 'Demo Reel & Animation Embed',
      aspectRatioLabel: '16:9 Video',
      summary:
        'Embedded YouTube demo reel showcasing 3D character art, environments, real-time work, and animation.',
      description:
        'Showreel featuring selected 3D characters, creatures, real-time environments, texturing, and animation work by Padraig Daly.',
      software: ['3D Animation', 'Video Editing', 'Unity'],
      specs: [
        { label: 'Source', value: 'YouTube Embed' },
        { label: 'Scope', value: '3D Design, Animation & Editing' },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=v-DOMh96d3c',
      isInteractive3D: false,
      embedHtml: '',
    },
  ],
  projects: [
    {
      id: 'silicon-synapse-vr',
      title: 'Silicon Synapse — Virtual Reality Art Experience',
      role: 'Technical Artist',
      discipline: 'Virtual Reality, Fluid Simulation & Unity Shader Graph',
      client: 'Alan James Burns · Fingal Arts Office & European Commission SciArt',
      year: '2019–2020',
      coverImage: '/assets/aistudio/Screenshot_2026-12-08_161121_6dee103d.png',
      coverPlaceholderLabel: 'Silicon Synapse — VR Experience',
      summary:
        'Technical Artist on Alan James Burns’ immersive virtual reality and psycho-acoustic art installation—creating fluid and dynamics simulations in Next Limit RealFlow and real-time VR animation and shaders with Unity Shader Graph.',
      challenge:
        'Silicon Synapse invites one viewer at a time into a dream-like, sensory journey inside the personified mind of “Technology” as it relives a lovers’ quarrel with “Nature” over sustainability, evolution, genetic engineering, and transhumanism. Visually, the work needed surreal, living fluid dynamics and luminous atmospheric forms capable of sustaining smooth, comfortable stereoscopic frame rates inside a real-time VR headset.',
      solution:
        'Using Next Limit RealFlow, I authored organic fluid and dynamics simulations and pre-render mesh tests that gave tactile, kinetic movement to the inner consciousness of a transhuman entity. I then translated and drove those visual motifs inside Unity using Unity Shader Graph—combining procedural vertex deformation, custom iridescent refractive shaders, and real-time VR animation synchronized to the psycho-acoustic soundscape.',
      deliverables: [
        'Fluid & dynamics simulations and pre-render meshes built in Next Limit RealFlow',
        'Custom real-time VR shaders & procedural animation in Unity Shader Graph',
        'Performance-tuned real-time VR scenes for single-viewer gallery installation',
        'Cross-disciplinary technical art collaboration with artists, writer, composer & coder',
      ],
      tools: ['Unity 3D', 'Unity Shader Graph', 'Next Limit RealFlow', 'Virtual Reality'],
      credits: [
        { role: 'Lead Artist', name: 'Alan James Burns' },
        { role: 'Technical Artist', name: 'Padraig Daly' },
        { role: 'Writer', name: 'Sue Rainsford' },
        { role: 'Collaborating Artists', name: 'Jason Dunne & Kev Ryan' },
        { role: 'Composer', name: 'Michael Riordan' },
        { role: 'Coder', name: 'Robert McGregor' },
      ],
      exhibitions: [
        'Commissioned by Fingal County Council Arts Office & European Commission SciArt programme',
        'Funded by the Arts Council of Ireland Open Call Award',
        'Developed with HUMAINT (European Commission Joint Research Centre)',
        'Premiered at Carnegie Library, Swords (Dublin); exhibited at Datami Festival (JRC Milan) & BOZAR (Brussels)',
      ],
      pressLink: {
        label: 'RTÉ Culture Feature — Silicon Synapse',
        url: 'https://www.rte.ie/culture/2019/1125/1079424-silicon-synapse-alanjames-burns-on-his-new-vr-artwork/',
      },
      videoUrl: 'https://www.youtube.com/watch?v=LjN3VC1GqwQ&t=70s',
      stages: [
        {
          id: 'ss-stage-1',
          phase: '01. VR Visual Reels & Experience Preview',
          detail:
            'Silicon Synapse engulfs each viewer in a conscious, dream-like realm exploring evolution, genetic engineering, and transhumanism. Developed alongside the European Commission’s HUMAINT research project on machine intelligence and human socio-emotional behaviour, the installation pairs intense spatial audio with real-time VR visuals.',
          embeds: [
            {
              url: 'https://www.youtube.com/watch?v=LjN3VC1GqwQ&t=70s',
              label: 'Silicon Synapse — VR Experience Feature (starts at 1:10)',
            },
            {
              url: 'https://www.youtube.com/watch?v=eoodeE8rcX0',
              label: 'Silicon Synapse — VR Sequence Footage',
            },
          ],
          caption: 'Real-time VR experience footage and exhibition previews',
        },
        {
          id: 'ss-stage-2',
          phase: '02. RealFlow Pre-Render Mesh & Fluid Dynamics Simulations',
          detail:
            'Built fluid and particle dynamics simulations in Next Limit RealFlow to capture visceral, organic motion—bridging the visual tension between biological “Nature” and digital “Technology”. Below are pre-render mesh tests validating fluid viscosity, surface tension, and organic silhouette movement before real-time VR translation.',
          embeds: [
            {
              url: 'https://www.youtube.com/watch?v=PLStixvlETk',
              label: 'RealFlow Pre-Render Mesh — Simulation Pass 01',
            },
            {
              url: 'https://www.youtube.com/watch?v=i2JtSJBIOyg',
              label: 'RealFlow Pre-Render Mesh — Simulation Pass 02',
            },
          ],
          caption: 'Next Limit RealFlow pre-render mesh dynamics tests',
        },
        {
          id: 'ss-stage-3',
          phase: '03. Unity Shader Graph & Real-Time VR Animation',
          detail:
            'Engineered custom node-based shaders in Unity Shader Graph to drive iridescent chromatic membranes, refractive translucent tentacles, and real-time VR animation at native headset refresh rates without stalling stereoscopic rendering.',
          embeds: [
            {
              url: 'https://www.youtube.com/watch?v=ljRBwepAOvo',
              label: 'Real-Time VR & Shader Graph Visual Sequence',
            },
          ],
          images: [
            {
              src: '/assets/aistudio/Screenshot_2026-12-08_161142_cb2d06a9.png',
              caption: 'Iridescent neural entity — refractive glass-like tentacles & chromatic shader detail',
            },
            {
              src: '/assets/aistudio/Screenshot_2026-12-08_161121_6dee103d.png',
              caption: 'Viewer interacting with floating real-time VR entities inside the experience',
            },
          ],
          caption: 'Unity Shader Graph lookdev and real-time animated entities',
        },
        {
          id: 'ss-stage-4',
          phase: '04. Studio Development & Gallery VR Installation',
          detail:
            'Experienced one person at a time inside a bespoke circular blacked-out booth with spatial psycho-acoustic audio. Jointly commissioned by Fingal County Council Arts Office and the European Commission’s SciArt programme with Arts Council of Ireland funding, Silicon Synapse premiered at the historic Carnegie Library in Swords and toured internationally to the Datami Festival (Milan) and BOZAR (Brussels).',
          images: [
            {
              src: '/assets/aistudio/Screenshot_2026-12-08_161057_2fc38d93.png',
              caption: 'Studio production setup with MRI brain projections, 3D entity monitors & VR headset stand',
            },
            {
              src: '/assets/aistudio/Screenshot_2026-12-08_161044_77042db5.png',
              caption: 'Single-viewer seated inside the illuminated circular VR installation booth',
            },
            {
              src: '/assets/aistudio/Screenshot_2026-12-08_161032_34135118.png',
              caption: 'Exterior view of the blacked-out cylindrical VR gallery booth',
            },
          ],
          caption: 'Single-viewer installation staging and production photography',
        },
      ],
    },
    {
      id: 'tabletop-minis-cthulhu-workflow',
      title: 'Designing, 3D Printing, and Painting Minis for Tabletop Games',
      role: 'Miniature Sculptor & 3D Artist',
      discipline: 'Tabletop Miniatures, ZBrush Sculpting & Resin 3D Printing',
      client: 'Cthulhu Tabletop Miniature · Cults3D & Sketchfab Release',
      year: '2021',
      coverImage: '/assets/aistudio/Screenshot-2021-08-12-15.22.09_4c68e2be.png',
      coverPlaceholderLabel: 'Cthulhu Tabletop Miniature — Render',
      summary:
        'Tabletop gaming has been around for decades, and one of the most exciting aspects of these games is the use of miniatures to represent characters and creatures during gameplay. With the advancements in technology, it is now possible to design, 3D print, and paint your own minis for use in tabletop games.',
      challenge:
        'Translating a heavily detailed creature concept like Cthulhu—complete with layered scales, curled facial tentacles, and fine claws—into a watertight miniature sculpture that reads clearly at tabletop scale and survives resin printing and support removal intact.',
      solution:
        'Sculpted high-relief organic details in ZBrush so surface textures catch dry-brushing and washes after printing, exported a clean .STL mesh for SLA resin 3D printing, carefully cleaned and sanded all support contact points, and hand-painted the physical miniature on a primed gaming base.',
      deliverables: [
        'High-resolution ZBrush creature sculpt & turntable renders',
        'Print-ready .STL miniature file published on Cults3D',
        'Interactive real-time 3D turntable published on Sketchfab',
        'Cleaned, sanded, and hand-painted physical resin miniature',
      ],
      tools: ['ZBrush', '3D Resin Printing (.STL)', 'Hand Painting & Dry Brushing', 'Sketchfab', 'Cults3D'],
      links: [
        {
          label: 'Download 3D Printable File (Cults3D)',
          shortLabel: 'Cults3D STL',
          url: 'https://cults3d.com/en/3d-model/game/cthulhu-joe3',
          primary: true,
        },
        {
          label: 'Inspect on Sketchfab',
          shortLabel: 'Sketchfab 3D',
          url: 'https://sketchfab.com/3d-models/cthulhu-2-44ca031c7b674a20b65ac13d22dff3e7',
        },
      ],
      conclusion:
        'In conclusion, designing, 3D printing, and painting minis for tabletop games is a fun and rewarding process. With the right tools and a little bit of creativity, you can create unique and detailed minis that can enhance your tabletop gaming experience. Remember that the process can vary depending on the software and printer used, but the steps are generally the same. Happy creating!',
      stages: [
        {
          id: 'mini-step-1-designing',
          phase: 'Step 1: Designing',
          detail:
            'The first step in creating minis for tabletop games is to come up with a concept or idea for the model. This can be a character or creature from the game, or something entirely new that you have created. Sketching out a rough design of the model can help to visualize the final product.',
          images: [
            {
              src: '/assets/aistudio/Screenshot-2021-08-12-15.22.24_d69e696b.png',
              caption: 'Full-body Cthulhu concept & lookdev render establishing silhouette, tentacles, and claws',
            },
            {
              src: '/assets/aistudio/Screenshot-2021-08-12-15.22.09_4c68e2be.png',
              caption: 'Close-up head, red eye, and surface scale design study',
            },
          ],
          caption: 'Establishing the Cthulhu creature silhouette, proportions, and visual tone',
        },
        {
          id: 'mini-step-2-modeling',
          phase: 'Step 2: 3D Modeling',
          detail:
            'Once the concept is established, the next step is to create a 3D model of the object using a 3D modeling software such as Maya, Blender, or ZBrush. This involves creating a wireframe of the model and then shaping and sculpting it to match the concept. It’s important to pay attention to the details of the model, as they will be important later on when texturing the model.',
          images: [
            {
              src: '/assets/aistudio/Screenshot-2021-08-12-15.29.10_084f1f3f.png',
              caption: 'ZBrush 2020.1.4 viewport — full-body profile sculpt in MatCap Red Wax (214,175 active points)',
            },
            {
              src: '/assets/aistudio/Screenshot-2021-08-12-15.29.02_addabee6.png',
              caption: 'ZBrush close-up detailing cranial scales, tentacles, and deep relief for crisp resin capture',
            },
          ],
          caption: 'High-detail digital sculpting inside ZBrush',
        },
        {
          id: 'mini-step-3-printing',
          phase: 'Step 3: 3D Printing',
          detail:
            'Once the 3D model is complete, it can be exported in a format that is compatible with the 3D printer. This is usually in the form of a .STL file. The model can then be printed using a 3D resin printer. The printing process can take several hours, depending on the size and complexity of the model.',
          embeds: [
            {
              url: 'https://sketchfab.com/models/44ca031c7b674a20b65ac13d22dff3e7/embed',
              label: 'Interactive 3D Model — Orbit the Cthulhu sculpt before .STL export & resin printing',
            },
          ],
          caption: 'Exporting the watertight .STL file for SLA resin printing (printable STL available on Cults3D)',
        },
        {
          id: 'mini-step-4-cleaning',
          phase: 'Step 4: Cleaning and Finishing',
          detail:
            'After printing, the model will need to be cleaned up and finished. This can involve removing any support material, smoothing out any rough edges, and sanding the surface of the model. This step is important to give the model a polished and professional look.',
          images: [
            {
              src: '/assets/aistudio/cu1_32bf1dec.png',
              caption: '3/4 specular clay pass checking surface smoothness, tentacle undercuts, and overhang zones',
              fit: 'contain',
            },
            {
              src: '/assets/aistudio/cu2_6ff3cff6.png',
              caption: 'Front orthographic view inspecting symmetry and clean surface transitions',
              fit: 'contain',
            },
            {
              src: '/assets/aistudio/cu3_5e5c83e9.png',
              caption: 'Side profile view verifying stance balance and delicate claw clearances',
              fit: 'contain',
            },
          ],
          caption: 'Support removal, surface smoothing, and multi-angle form inspection prior to priming',
        },
        {
          id: 'mini-step-5-painting',
          phase: 'Step 5: Painting',
          detail:
            'The final step in creating minis for tabletop games is painting the model. There are several techniques that can be used to paint 3D models, and the technique that you choose will depend on the type of model that you are working on and your personal preferences. Some popular techniques include priming, dry brushing, airbrushing, and hand painting. It’s important to pay attention to the details and make sure that the paint job matches the concept.',
          images: [
            {
              src: '/assets/aistudio/2021-08-11_9462c2be.jpg',
              caption: 'Finished 3D-printed resin Cthulhu tabletop miniature — primed, hand-painted, and dry-brushed with green scales and crimson eyes',
              fit: 'contain',
            },
          ],
          caption: 'Physical resin print primed, base-coated, dry-brushed, and mounted on a tabletop gaming base',
        },
      ],
    },
    {
      id: 'men-yoroi-menpou-mask',
      title: 'Men Yoroi – Menpou',
      role: '3D Sculptor & Prop Fabricator',
      discipline: 'Prop Design, ZBrush Digital Sculpting & Elegoo Mars 3D Printing',
      client: 'Redwood Samurai Mask · Sketchfab & Cults3D Release',
      year: '2020–2021',
      coverImage: '/assets/aistudio/DSC_3202_a095cc3c.jpg',
      coverPlaceholderLabel: 'Men Yoroi – Menpou Redwood Samurai Mask',
      summary:
        'The Men-yoroi is an important part of samurai culture and history, still highly respected and admired today as a symbol of strength, courage, and honor. This redwood samurai mask was inspired by smoke and fire, sculpted in ZBrush, and 3D printed on an Elegoo Mars resin printer.',
      challenge:
        'Researching traditional samurai armor symbolism while crafting a fierce, flowing mask silhouette inspired by a warrior emerging from a smoke-filled battlefield—then carving realistic wood grain, knots, and burls deep enough to survive SLA resin printing and hand-painting.',
      solution:
        'Sculpted organic smoke-and-fire movement across the cheeks, brow, and jaw in ZBrush (over 2.1 million active polygons) with detailed dark redwood surface grain and tie-cord mounting holes, then reproduced the fine carved texture at high resolution on an Elegoo Mars 3D resin printer before hand-painting the physical mask.',
      deliverables: [
        '2.1M+ polygon ZBrush digital sculpt with hand-carved redwood grain',
        'Textured interactive 3D redwood lookdev published on Sketchfab',
        'High-resolution 3D printable .STL file released on Cults3D',
        'Elegoo Mars SLA resin prints & finished hand-painted physical mask',
      ],
      tools: ['ZBrush', 'Elegoo Mars 3D Resin Printer', 'Substance / Wood Lookdev', 'Hand Painting', 'Sketchfab', 'Cults3D'],
      links: [
        {
          label: 'Download 3D Printable File (Cults3D)',
          shortLabel: 'Cults3D STL',
          url: 'https://cults3d.com/en/3d-model/art/samurai-mask-joe3',
          primary: true,
        },
        {
          label: 'Textured Mask on Sketchfab',
          shortLabel: 'Sketchfab 3D',
          url: 'https://sketchfab.com/3d-models/samurai-mask-4b2a3883a4854f1aa99b32b911496653',
        },
      ],
      conclusion:
        'Overall, the design process for Men-yoroi was a challenging and exciting experience. Using ZBrush, I was able to create a mask that evokes the fierce and powerful spirit of the samurai, while also paying homage to the natural beauty of wood. The final product is a stunning and unique piece that is both visually impressive and highly detailed. If you are interested in commissioning a similar piece or have a custom prop project in mind, feel free to get in touch.',
      stages: [
        {
          id: 'menyoroi-stage-1-concept-sculpt',
          phase: '01. Research, Smoke & Fire Form in ZBrush',
          detail:
            'The design process for Men-yoroi began with researching traditional samurai masks and their symbolism to convey strength and ferocity. Inspired by the elements of smoke and fire—evoking a warrior emerging from a smoke-filled battlefield, his face obscured by smoke and ash—the mask’s shape and form were sculpted in ZBrush to give it a sense of movement and flow, as if it were made of smoke.',
          images: [
            {
              src: '/assets/aistudio/resize-padraig-daly-2020-07-25-5_04d480b8.jpg',
              caption: 'ZBrush 2019.1.2 viewport — front sculpt in MatCap Red Wax (2.127M active points) showing swirling smoke forms and fangs',
            },
          ],
          caption: 'Sculpting dynamic smoke-and-fire contours and traditional menpou proportions in ZBrush',
        },
        {
          id: 'menyoroi-stage-2-redwood-texture',
          phase: '02. Dark Redwood Wood Grain & Textured 3D Lookdev',
          detail:
            'Once the overall form and shape of the mask were established, the next step was to add details and textures. The mask was textured to look like dark redwood, a type of wood known for its strength and durability. Using ZBrush’s sculpting tools, I carved intricate wood grain, knots, burls, and other natural wood imperfections directly across the surface.',
          embeds: [
            {
              url: 'https://sketchfab.com/models/4b2a3883a4854f1aa99b32b911496653/embed',
              label: 'Interactive 3D Inspect — Textured Redwood Men-yoroi Mask on Sketchfab',
            },
          ],
          images: [
            {
              src: '/assets/aistudio/resize-padraig-daly-2020-07-25-1_e332a7c9.jpg',
              caption: 'Front 3/4 textured redwood Model Inspector view showing snarling ivory teeth and curling smoke contours',
            },
            {
              src: '/assets/aistudio/resize-padraig-daly-2020-07-25-4_80bf81cc.jpg',
              caption: 'Close-up of carved redwood knots, grain ridges, and layered organic scrolls',
            },
            {
              src: '/assets/aistudio/resize-ed18227xyaa-m7y_c24d9d27.jpg',
              caption: 'Side 3/4 profile detailing sculpted grain depth and shinobi-no-o cord mounting holes',
            },
          ],
          caption: 'Hand-carved redwood wood grain, burls, knots, and real-time Sketchfab turntable',
        },
        {
          id: 'menyoroi-stage-3-elegoo-printing',
          phase: '03. High-Resolution 3D Printing on Elegoo Mars',
          detail:
            'The next step in the process was 3D printing the mask using an Elegoo Mars 3D resin printer. The Elegoo Mars is a high-resolution printer that allows for fine details and accurate reproductions—capturing the intricate carved wood-grain lines, sharp fangs, and undercut curls cleanly straight off the build plate.',
          images: [
            {
              src: '/assets/aistudio/resize-ed8freywsaqquxo_ef3984f1.jpg',
              caption: 'Fresh Elegoo Mars grey resin print straight off the build plate with support lattice attached',
            },
            {
              src: '/assets/aistudio/20211203_212732_4566dc3e.jpg',
              caption: 'High-density print orientation with cross-braced vertical resin supports on the build platform',
            },
            {
              src: '/assets/aistudio/resize-ed177ohxsaix3t1_3058982e.jpg',
              caption: 'Cured grey resin Men-yoroi print on the workbench after careful support removal',
            },
            {
              src: '/assets/aistudio/20211204_131735_59ce9e21.jpg',
              caption: 'Macro close-up showing the carved wood grain and smoke ridges reproduced cleanly in resin',
            },
            {
              src: '/assets/aistudio/20211204_130632_dbbf9970.jpg',
              caption: 'Monochrome surface inspection of the raw cured print resting in its presentation box',
            },
          ],
          caption: 'Elegoo Mars SLA resin printing, support removal, and raw surface detail verification',
        },
        {
          id: 'menyoroi-stage-4-finished-mask',
          phase: '04. Finished Hand-Painted Redwood Physical Mask',
          detail:
            'With the cured resin mask cleaned and primed, hand-painted dark redwood tones, recessed shadow washes, and bone-ivory teeth bring the sculpted grain to life—resulting in a finished physical prop that looks and feels like a hand-carved lacquered wooden samurai mask.',
          images: [
            {
              src: '/assets/aistudio/DSC_3202_a095cc3c.jpg',
              caption: 'Finished painted physical Men-yoroi mask — straight-on view in deep crimson redwood and ivory',
            },
            {
              src: '/assets/aistudio/DSC_3193_ea794fd9.jpg',
              caption: '3/4 studio photo showcasing the rich stained wood-grain relief and sculpted fangs',
            },
          ],
          caption: 'Final painted physical 3D print capturing the look and feel of carved dark redwood',
        },
      ],
    },
  ],
};

export const CORE_EXPERTISE = [
  {
    number: '01',
    title: '3D Design & Sculpting',
    tools: 'ZBrush · High-Poly Modeling · Miniatures',
    description:
      'I have a deep understanding of digital sculpting and modeling, utilizing ZBrush to create intricate, lifelike designs. From high-resolution characters to complex textures, my skills ensure that each project is crafted with precision and artistry.',
  },
  {
    number: '02',
    title: 'Texturing with Substance Painter',
    tools: 'Substance Painter · PBR · Lookdev',
    description:
      'My experience in texturing with Substance Painter allows me to bring realism to each model, using PBR techniques to create authentic, detailed surfaces that enhance visual depth.',
  },
  {
    number: '03',
    title: 'Game Development with Unity',
    tools: 'Unity · Lighting · Environments · PC / Console / Mobile',
    description:
      'In game development, I use Unity to build interactive and engaging worlds. From terrain creation to lighting and particle effects, I integrate my 3D models seamlessly into immersive game environments across PC, console, and mobile platforms.',
  },
  {
    number: '04',
    title: 'Prop Design & 3D Printing',
    tools: 'CAD · FDM & SLA · ABS, PLA & Resin',
    description:
      'I also specialize in prop design, leveraging 3D printing technologies like FDM and SLA to produce durable, visually accurate props for film and live events. I work with materials such as ABS, PLA, and resin to ensure both functionality and aesthetic quality.',
  },
];

export const DISCIPLINE_STRIP = [
  '3D Design & Sculpting',
  'Game Design & Unity',
  'TV & Film Props',
  'CAD for 3D Printing',
  '3D Animation',
  'Music Video & Editing',
];
