export type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  highlights: string[]
  mockupText?: string
  mockupColor?: string
  mockupAccent?: string
  mockupVideo?: string
  mockupPoster?: string
  hasAudio?: boolean
  actions?: {
    label: string
    href?: string
    variant?: 'primary' | 'ghost' | 'inferno' | 'black'
    ariaLabel: string
  }[]
  modalSections: {
    heading: string
    intro?: string
    groups?: {label: string; text: string}[]
    items?: (
      | string
      | {
          label: string
          text: string
        }
      | {
          title: string
          details: {label: string; text: string}[]
        }
    )[]
  }[]
}

export const projects: Project[] = [
  {
    id: 'daily-wisdom',
    title: 'Daily Wisdom',
    description:
      'A full-stack quote management app with authentication, Supabase/PostgreSQL storage, archive and deleted states, search, and accessibility-focused controls.',
    tech: ['TypeScript','JavaScript','Supabase','PostgreSQL','HTML','CSS'],
    highlights:[
      'Built quote CRUD flows with archive and 30-day deleted states',
      'Implemented Supabase authentication, row-level security, and sync behavior',
      'Added search, date filtering, keyboard-friendly controls, and ARIA labels'
    ],
    mockupText:'Daily Wisdom',
    mockupColor:'#0f3f5f',
    mockupAccent:'#7dd3fc',
    mockupVideo:`${import.meta.env.BASE_URL}assets/Daily Wisdom Demo.mp4`,
    mockupPoster:`${import.meta.env.BASE_URL}assets/Daily Wisdom Demo.png`,
    actions:[
      {
        label:'Git Hub',
        href:'https://github.com/Matthevvisionary/Daily-Wisdom',
        variant:'primary',
        ariaLabel:'View the Daily Wisdom code on Git Hub'
      },
      {
        label:'DEPLOYED SITE',
        href:'https://matthevvisionary.github.io/Daily-Wisdom/',
        variant:'black',
        ariaLabel:'View the Daily Wisdom deployed site'
      }
    ],
    modalSections:[
      {
        heading:'Overview',
        intro:'Daily Wisdom is a full-stack quote management application that helps users build and organize personal quote collections. Designed with both usability and long-term maintainability in mind, it combines secure cloud synchronization, advanced search, accessibility-first interactions, and thoughtful data management to create a seamless experience across sessions and devices.'
      },
      {
        heading:'Features',
        items:[
          'Session-based random quote selection',
          '30-day soft delete & recovery',
          'Secure cloud storage for personal quote collections',
          'Quote collection'
        ]
      },
      {
        heading:'Engineering',
        items:[
          'Seeded randomization and client-side state management for session-based quote history.',
          'Soft delete architecture using status-based records, scheduled expiration, and permanent deletion workflow.',
          'Authentication workflow with automatic reconciliation between local and cloud data after sign-in.',
          'PostgreSQL database with Supabase and Row-Level Security (RLS) to isolate user data',
          'Aggregate data calculations and batch operations for quote management',
          'Semantic HTML, ARIA labels, focus management, and accessible modal interactions'
        ]
      },
      {
        heading:'UX Design',
        items:[
          'Maintains the current quote and navigation sequence across page changes within a session, allowing users to continue browsing where they left off once returning to the home page.',
          'Allows users to recover deleted quotes within 30 days if they change their mind or deleted a quote accidentally.',
          'Multi-parameter search by keyword, creator, source, and date',
          'Seamlessly synchronizes user changes made offline after reconnecting to prevent inconsistencies between local and cloud data, allowing users to get the same experience when switching devices',
          'Quote management dashboard with collection statistics and bulk deletion, simplifying the maintenance of large quote collections'
        ]
      },
      {
        heading:'Accessibility Features',
        items:[
          'Keyboard accessibility',
          'Screen reader support',
          'Accessible forms',
          'Focus management',
          'High color contrast',
          'Reduced motion support'
        ]
      },
      {
        heading:'Technical Stack',
        groups:[
          {label:'Frontend',text:'TypeScript, JavaScript, HTML5, CSS3'},
          {label:'Backend & Database',text:'Supabase, PostgreSQL'},
          {label:'Architecture',text:'Row-Level Security (RLS), Client-side state management'}
        ]
      }
    ]
  },
  {
    id: 'youtube-moodboard',
    title: 'YouTube Moodboard',
    description: 'An Electron desktop app that turns a list of YouTube links into a randomized video moodboard grid with local playlist persistence.',
    tech: ['Electron','Node.js','JavaScript','HTML','CSS'],
    highlights:[
      'Built a desktop app using Electron, Node.js, and IPC',
      'Used the Node fs module to save and restore playlist data locally',
      'Created a dynamic 2x2 embedded video grid from user-provided links'
    ],
    mockupText:'Moodboard',
    mockupColor:'#241f3b',
    mockupAccent:'#fbbf24',
    mockupVideo:`${import.meta.env.BASE_URL}assets/YouTube Moodboard Demo.mp4`,
    mockupPoster:`${import.meta.env.BASE_URL}assets/YouTube Moodboard Demo.png`,
    actions:[
      {
        label:'Git Hub',
        href:'https://github.com/Matthevvisionary/youtube-moodboard',
        variant:'primary',
        ariaLabel:'View the YouTube Moodboard code on Git Hub'
      }
    ],
    modalSections:[
      {
        heading:'Overview',
        intro:'A desktop application that transforms YouTube into a customizable moodboard by displaying up to four videos in a synchronized 2×2 layout. Designed as a focused workspace for creative inspiration, the interface prioritizes performance and usability by limiting the grid to four simultaneous videos rather than pursuing a larger, more resource-intensive layout.'
      },
      {
        heading:'Project Highlights',
        items:[
          '2×2 Video Workspace: Designed a four-video layout that balances creative flexibility with system performance, avoiding the resource demands of larger grids.',
          'Electron Desktop Architecture: Built with Electron, combining a Chromium-based interface with Node.js to deliver a native desktop experience.',
          'Persistent Layouts: Saved moodboard configurations locally using the Node.js file system, allowing sessions to be restored between launches.',
          'Renderer–Main Process Communication: Implemented Electron IPC to safely coordinate user interactions with local file operations.',
          "Embedded Media Integration: Worked within YouTube's iframe embedding restrictions while navigating browser security limitations and playback constraints.",
          'Minimal Interface: Designed a distraction-free workspace that emphasizes visual inspiration rather than traditional video browsing.',
          'Creative Workspace: Eliminates the need to manage multiple browser windows by presenting reference videos in a single organized workspace.'
        ]
      },
      {
        heading:'Technical Stack',
        groups:[
          {label:'Desktop',text:'Electron'},
          {label:'Frontend',text:'JavaScript, HTML5, CSS3'},
          {label:'Backend',text:'Node.js'},
          {label:'Architecture',text:'IPC, Local filesystem persistence'}
        ]
      }
    ]
  },
  {
    id: 'build-the-inferno',
    title: 'Build the Inferno',
    description: 'A TypeScript rhythm/action game prototype with custom SVG-based visuals and Tailwind UI.',
    tech: ['React','TypeScript','Vite','Tailwind CSS','HTML Canvas','SVG','React Router'],
    highlights:[
      'Built game-style interactions with TypeScript',
      'Used SVG paths and effects for dynamic arena-rock styling',
      'Learned Tailwind and Vite project structure through a larger app'
    ],
    mockupText:'Rhythm Game',
    mockupColor:'#2d1e42',
    mockupAccent:'#f472b6',
    mockupVideo:`${import.meta.env.BASE_URL}assets/Build the Inferno Demo.mp4`,
    mockupPoster:`${import.meta.env.BASE_URL}assets/Build the Inferno Demo.png`,
    hasAudio:true,
    actions:[
      {
        label:'Git Hub',
        href:'https://github.com/Matthevvisionary/build-the-inferno',
        variant:'primary',
        ariaLabel:'View the Build the Inferno code on Git Hub'
      },
      {
        label:'Live Demo',
        href:'https://matthevvisionary.github.io/build-the-inferno/',
        variant:'black',
        ariaLabel:'Play the Build the Inferno live demo'
      },
      {
        label:'View Design Case Study',
        href:`${import.meta.env.BASE_URL}case-studies/build-the-inferno/`,
        variant:'inferno',
        ariaLabel:'View the Build the Inferno design case study'
      }
    ],
    modalSections:[
      {
        heading:'Overview',
        intro:'Build the Inferno is a full-screen browser reaction game where players hit timed targets to increase their score, build combo multipliers, and raise a dynamic heat level. As the streak grows, custom flame particles, lighting, and visual effects intensify, creating an increasingly energetic arcade experience.'
      },
      {
        heading:'Technical Highlights',
        items:[
          {label:'Gameplay System:',text:'Designed randomized target spawning with a 3.8-second lifetime and a two-target active limit. Successful hits build score, combo, and heat, while misses reset the combo and reduce intensity.'},
          {label:'Real-Time Animation:',text:'Used requestAnimationFrame to animate each target’s countdown ring and manage time-based expiration.'},
          {label:'Custom Particle Engine:',text:'Built an HTML Canvas flame system whose particle count, spread, velocity, size, lifespan, and color respond dynamically to player performance.'},
          {label:'Reactive Visual Feedback:',text:'Connected one shared heat value to the flame simulation, HUD colors, score glow, heat meter, screen tint, and glowing barbed-wire decorations.'},
          {label:'State Synchronization:',text:'Combined React state for rendered UI with refs for frequently accessed gameplay values, preventing timers and callbacks from reading stale state.'},
          {label:'Programmatic Graphics:',text:'Constructed targets, countdown indicators, crosshairs, hit bursts, and decorative barbed wire with inline SVG rather than pre-rendered image assets.'},
          {label:'Lifecycle Management:',text:'Cleaned up animation frames, intervals, event listeners, and temporary visual effects to prevent background work after components unmount.'}
        ]
      },
      {
        heading:'UX Design',
        items:[
          'Animated real-time score HUD at top of screen',
          'Combo and heat indicators that communicate player performance in real time',
          'Responsive typography and full-screen arcade presentation',
          'Keyboard interaction',
          'Hit effects and visual feedback for successful interactions',
          'Used SVG paths and effects for dynamic arena-rock styling to immerse the user in a concert experience'
        ]
      },
      {
        heading:'Technical Stack',
        groups:[
          {label:'Frontend',text:'React, TypeScript'},
          {label:'Build Tooling',text:'Vite'},
          {label:'Routing',text:'React Router'},
          {label:'Styling & Graphics',text:'Tailwind CSS, HTML Canvas, SVG'},
          {label:'Game Systems & Animation',text:'React state management and refs, requestAnimationFrame, particle effects, timer and lifecycle management'}
        ]
      }
    ]
  },
  {
    id: 'swipe-file',
    title: 'Swipe File',
    description: 'A full-stack knowledge management app with a Manifest V3 Chrome extension, Express/MongoDB database integration, asynchronous client-side DOM scraping, and a responsive visual grid dashboard.',
    tech: ['JavaScript','Node.js','Express','MongoDB','HTML','CSS'],
    highlights:[
      'Built a client-side DOM-scraping engine using a custom Chrome extension to bypass login walls and extract clean post data',
      'Developed a secure REST API pipeline with Express.js and CORS to handle cross-domain JSON data persistence',
      'Designed a high-performance visual dashboard using raw data models instead of heavy tracking-filled native <iframe> embeds'
    ],
    mockupText:'Auto Apply',
    mockupColor:'#0b2734',
    mockupAccent:'#7dd3fc',
    mockupVideo:`${import.meta.env.BASE_URL}assets/Swipe File Demo.mp4`,
    mockupPoster:`${import.meta.env.BASE_URL}assets/Swipe File Demo.png`,
    actions:[
      {
        label:'Git Hub',
        variant:'primary',
        ariaLabel:'Swipe File Git Hub repository coming soon'
      },
      {
        label:'Download (Coming Soon)',
        variant:'black',
        ariaLabel:'Swipe File download coming soon'
      }
    ],
    modalSections:[
      {
        heading:'Overview',
        intro:'A private, full-stack personal knowledge management system designed to clip, parse, and catalog high-performing content strategy advice from LinkedIn and Instagram. The architecture leverages a lightweight Chrome Extension to bypass complex platform login walls, pairing it with an asynchronous event-driven dashboard.'
      },
      {
        heading:'🛠 Key Features',
        items:[
          {
            title:'Zero-API DOM-Scraping Engine',
            details:[
              {label:'The Feature',text:'Instantly extracts post data (author metadata, body copy, and media assets) across multiple platforms with a single click, completely bypassing the need for restricted Meta or LinkedIn graph APIs.'},
              {label:'The UX',text:'Seamlessly injects a custom "Save to Swipe File" action button directly into the native LinkedIn and Instagram user interfaces.'}
            ]
          },
          {
            title:'High-Performance Portfolio Dashboard',
            details:[
              {label:'The Feature',text:'A centralized visual workspace displaying saved posts in a highly scannable, asynchronous dashboard.'},
              {label:'The UX',text:'Categorization tags, platform-specific filtering, and internal search capabilities to easily retrieve stored copywriting frameworks.'}
            ]
          },
          {
            title:'Context-Preserving External Linking',
            details:[
              {label:'The Feature',text:'Every saved card deep-links back to the original live publication thread on LinkedIn or Instagram.'},
              {label:'The UX',text:'Allows you to instantly rejoin the active comment section or verify metrics without breaking the app layout.'}
            ]
          }
        ]
      },
      {
        heading:'⚙ Engineering & System Design Decisions',
        items:[
          {
            title:'Bypassing Login-Walled Networks via Client-Side Injections',
            details:[
              {label:'The Challenge',text:'Platforms like Meta and LinkedIn employ heavy security barriers, anti-scraping scripts, and login-walls that block server-side HTTP scraping engines (like Puppeteer or Cheerio).'},
              {label:'The Engineering Solution',text:'Leveraged a Chrome Extension (Manifest V3) architecture using Content Scripts. Because the extension executes inside the context of an already-authenticated browser tab, it functions seamlessly as an explicit user-driven utility, removing the need for programmatic session management or authentication handling.'}
            ]
          },
          {
            title:'Asynchronous DOM Injections & Mutation Targets',
            details:[
              {label:'The Challenge',text:'Modern Single Page Applications (SPAs) like LinkedIn dynamically load content as the user scrolls. A script that runs only on initial page load will miss new content.'},
              {label:'The Engineering Solution',text:'Built the extension script around a target selection framework. The script queries the DOM using specific CSS classes (e.g., .update-components-text for LinkedIn updates) to isolate the correct parent containers, ensuring the custom action button mounts reliably even during asynchronous content updates.'}
            ]
          },
          {
            title:'Optimizing App Performance: Storage Over Heavy Embeds',
            details:[
              {label:'The Challenge',text:'Rendering native LinkedIn/Instagram <iframe> codes at scale slows down page performance. Loading dozens of third-party widgets simultaneously demands heavy tracking scripts, layout shifts, and massive network bandwidth.'},
              {label:'The Engineering Solution',text:'Chose a Clean Schema Extraction Pattern. The extension isolates and extracts raw text strings and static image hosting URLs, saving them directly to a MongoDB database. The frontend app then renders this decoupled data natively via optimized CSS, achieving sub-second load times and a consistent UI.'}
            ]
          },
          {
            title:'CORS & Secure Local Ingestion Pipeline',
            details:[
              {label:'The Challenge',text:'Chrome extensions face strict security policies when transmitting data out of an external browser tab to a local development machine.'},
              {label:'The Engineering Solution',text:"Implemented an Express.js backend server with CORS (Cross-Origin Resource Sharing) middlewares enabled. This allows the extension's fetch() requests to securely cross browser domains, securely packaging the scraped data arrays into JSON payloads for database storage."}
            ]
          }
        ]
      },
      {
        heading:'Technical Stack',
        groups:[
          {label:'Frontend',text:'HTML5, CSS3, Vanilla JavaScript'},
          {label:'Backend',text:'Node.js, Express.js'},
          {label:'Database & Data Modeling',text:'MongoDB, Mongoose'},
          {label:'Browser Extension',text:'Chrome Extension, Manifest V3, Content Scripts, Web DOM APIs, Chrome Storage API'},
          {label:'API & Communication',text:'REST API, Fetch API, JSON, CORS'}
        ]
      }
    ]
  }
]
