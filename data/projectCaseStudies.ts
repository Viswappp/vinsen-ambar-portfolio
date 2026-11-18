/**
 * Case studies keyed by the slugs in data/portfolio.ts.
 * Keep these descriptions accurate and suitable for public sharing.
 * Optional sections are hidden automatically by ProjectCaseStudy.tsx.
 */

export type ProjectReleaseLink = {
  /** Used to choose an icon for the external link. */
  platform: "playstation" | "nintendo" | "xbox" | "steam" | "meta" | "website" | "mobile" | "other";
  /** Visible store or platform name, e.g. PlayStation Store. */
  label: string;
  /** Leave empty if there is no public URL; it will not be shown as a link. */
  url?: string;
};

export type ProjectCaseStudy = {
  /** Short introduction next to the project title. */
  summary: string;
  /** Short line above the detailed case study. */
  headline: string;
  company: string;
  role: string;
  duration: string;
  genre?: string;
  platforms: string[];
  overview: string[];
  involvement?: string[];
  learnings?: string[];
  improvements?: {
    title?: string;
    description?: string;
  }[];
  /** Optional public release links; if missing, Results is not displayed. */
  releaseLinks?: ProjectReleaseLink[];
};

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  "arc-runner": {
    summary:
      "My first hands on game QA experience at Agate International, working with a multiplayer cyberpunk roguelite across console platforms.",
    headline: "Where my game QA journey began.",
    company: "Agate International",
    role: "QA Game Tester — Internship",
    duration: "Approximately 2 month",
    genre: "Multiplayer roguelite / Third person shooter",
    platforms: ["PS4", "PS5", "Xbox", "Nintendo Switch"],

    overview: [
      "Arc Runner is a third-person shooter roguelite set in a futuristic cyberpunk world. One of its defining features is multiplayer gameplay.",
      "The game was ported to several console platforms, including PlayStation 4, PlayStation 5, Xbox, and Nintendo Switch.",
    ],

    involvement: [
      "• Arc Runner was the first project I joined during my QA internship at Agate International. Being involved in a multi-platform port gave me my first hands-on exposure to the game development industry and the responsibilities of a game QA tester.",
      "• During roughly one month on the project, I began learning how to understand game requirements, prepare and execute appropriate test cases, work with console development and test hardware, and communicate issues to the team.",
    ],

    learnings: [
      "• Understanding the responsibilities of a QA tester and how to contribute effectively within a game development team.",
      "•Learning the fundamentals of SDLC (Software Development Life Cycle) and STLC (Software Testing Life Cycle).",
      "• Designing and executing test cases based on project requirements, including choosing suitable testing approaches for different features.",
      "• Becoming familiar with console developer kits and test kits for PlayStation, Nintendo Switch, and Xbox.",
      "• Understanding how online multiplayer features work on console platforms.",
      "• Communicating bugs and other testing findings clearly to teammates.",
    ],

    improvements: [
      {
        title: "Understanding the game more thoroughly",
        description:
          "I wanted to improve the accuracy and breadth of my testing by spending more time with the game design documentation and exploratory testing. A stronger grasp of the UI/UX, gameplay flow, objectives, and overall experience would help me design more detailed test cases with wider coverage.",
      },
      {
        title: "Adapting to a new industry",
        description:
          "Because I was new to the game development industry, I needed to put in extra effort to learn its tools, workflows, and expectations. That learning curve motivated me to build a stronger foundation in game QA.",
      },
    ],

    // 05 / RESULTS — publicly available store pages, not confidential QA artifacts.
    releaseLinks: [
      {
        platform: "playstation",
        label: "PlayStation Store",
        url: "https://store.playstation.com/en-us/concept/10006894",
      },
      {
        platform: "nintendo",
        label: "Nintendo Store",
        url: "https://www.nintendo.com/us/store/products/arcrunner-switch/",
      },
      {
        platform: "xbox",
        label: "Xbox Store",
        url: "https://www.xbox.com/en-US/games/store/arcrunner/9mw7xqdqn1g1",
      },
    ],
  },
  

"beneath-oresa": {
  summary: "",
  headline: "",
  company: "Agate International",
  role: "QA Game Tester - Internship",
  duration: "-",
  genre: "Roguelike Deckbuilder",

  platforms: ["PS4", "PS5", "Xbox", "Nintendo Switch"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Beneath Oresa is a roguelike deckbuilder game with comic-style visuals. In this game, player s must choose a character to use and battle enemies through the cards they acquire. These cards cannot all be used at once, as actions are limited by an energy system. This mechanic requires players to carefully plan and execute the best strategy in each round.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "In the Beneath Oresa project, I had the opportunity to gain deeper insight into game development, particularly in the process of porting a game to multiple platforms from the ground up. This included learning about adapting game design for consoles, understanding game flow, identifying key concerns when bringing a game to consoles, navigation through controllers, as well as UI/UX adjustments and much more. Sadly, the limited duration of my internship meant I could not be involved in the project until its official launch to the each platforms. However, I was able to contribute to the project by performing testing activities on the game and providing feedback to the team.",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Creating test cases based on the game’s features.",
    "Performing various types of testing, such as smoke testing, performance testing, regression testing, functionality testing, and most importantly, compliance testing according to platform requirements.",
    "Documenting controller navigation to support UI/UX improvements",
    "Collaborating and communicating with programmers and artists regarding identified issues and providing feedback to the team.",
    "Gaining a deeper understanding of how the SDLC works in game porting, as I was involved from the very beginning of the project",
    "Leading a bug triage for the first time within a sprint, which was a valuable experience in understanding how to prioritize and manage issues effectively.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  improvements: [
    {
      title: "Documentation: ",
      description: "Since I joined the project from the beginning but was unable to stay until the end due to contractual reasons, the documentation was not fully covered and could have been improved further.",
    },
    {
      title: "Bug Reporting: ",
      description: "Ensured bug reports were written more clearly, especially in the description, steps to reproduce, and expected results. Since not everyone on the team was deeply familiar with the game, it was important to create bug reports that could be easily understood by all team members",
    },
  ],

  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "playstation",
        label: "PlayStation Store",
        url: "https://store.playstation.com/en-id/product/EP2946-CUSA49028_00-0286622805259714",
      },
      {
        platform: "nintendo",
        label: "Nintendo Store",
        url: "https://www.nintendo.com/us/store/products/beneath-oresa-switch/",
      },
      {
        platform: "xbox",
        label: "Xbox Store",
        url: "https://www.xbox.com/id-ID/games/store/beneath-oresa/9P5GCJBN3CGM",
      },
  ],
  },

"maid-of-sker-vr": {
  summary: "First Project at Agate for Porting Game to Virtual Reality (VR)",
  headline: "",
  company: "Agate International",
  role: "QA Game Tester",
  duration: "15 Months",
  genre: "Survival Horror, First Person",

  platforms: ["PS5", "META QUEST", "STEAM"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Maid of Sker VR is a first-person survival horror, set in a remote hotel with a gory and macabre history from Welsh folklore. The game was originally developed as a PC title, and the developer wanted to make the experience more immersive and engaging by bringing players into the game world through VR. While it may not be considered a modern VR game where every object in the environment can be interacted with, I was still quite satisfied with and impressed by the game design and interactions implemented by Agate’s porting team. This project helped me develop not only my technical QA skills but also my project ownership, coordination, communication, and decision-making abilities.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "• Taking on the role of QA PIC for this project, overseeing the QA process and ensuring testing activities were properly coordinated throughout the development cycle",
    "• Researching and gaining a deeper understanding of VR devices, particularly the PlayStation VR2 (PSVR2) and Meta Quest 3, including their features, limitations, and platform-specific behavior.",
    "• Testing VR gameplay behavior and interactions and discussing the findings with the Game Designer to ensure the intended user experience (UX) was properly delivered.",
    "• Creating and executing test cases based on the specific VR environment, platform, and interaction methods.",
    "•Collaborating and communicating with the entire team, both internally and with global teams, to discuss project progress, testing results, issues, and overall project requirements.",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Learning to take ownership as the QA PIC and manage the project effectively. This experience also helped me develop skills that could support my future growth toward a Project Manager role.",
    "Gaining hands on experience with the VR environment, as this was also the team’s first time working on a VR port. It was a unique challenge that pushed me to learn quickly, adapt to new testing approaches, and better understand VR-specific requirements.",
    "Learned to create a more structured testing approach and schedule based on project priorities.",
    "Worked closely with Game Designers, Developers, and other team members to discuss VR-related issues and determine appropriate solutions",
    "Learning about game rendering pipelines, particularly HDRP and URP, and understanding how they can significantly impact the performance, visuals, and overall experience of a VR game.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  improvements: [
    {description: "Explore how VR environments work and how players interact with and experience the game world. Understand how environmental design, spatial awareness, and immersion influence the overall gameplay experience.",},
    {description: "Research how players prefer to explore VR worlds, including their expectations, exploration habits, freedom of movement, and the types of experiences that encourage them to discover and interact with their surroundings.",},
    {description: "Investigate how UI elements should be implemented in VR to ensure they are intuitive, accessible, and consistent with the game's theme. Consider how information should be presented without disrupting immersion or obstructing the player's view.",},
    {description: "Define the experience and emotions the developers want to deliver to players. Identify the atmosphere, feelings, and level of immersion the game aims to create, ensuring that every design decision supports the intended creative vision.",},
    {description: "Determine how players should interact with objects in the VR environment. Research intuitive interaction methods such as grabbing, holding, moving, rotating, activating, and manipulating objects using VR controllers or hand-tracking technology.",},
    {description: "Explore effective VR gameplay mechanics that take advantage of the unique capabilities of virtual reality. Consider movement systems, interaction mechanics, navigation, environmental puzzles, feedback systems, and other mechanics that make the gameplay feel natural, engaging, and comfortable.",},
    {description: "Research ways to minimize motion sickness, reduce physical discomfort, and make the game accessible to different types of players. Consider movement options, locomotion systems, interaction distances, and adjustable comfort settings.",},
    {description: "Investigate how sound design, lighting, visual effects, spatial audio, and environmental responses can enhance immersion and make the virtual world feel more alive and responsive to player actions.",},
    
  ],

  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "playstation",
        label: "PlayStation Store",
        url: "https://store.playstation.com/en-us/concept/10017684",
      },
      {
        platform: "meta",
        label: "Meta Quest Store",
        url: "https://www.meta.com/experiences/maid-of-sker-vr/24360297030233197/?srsltid=AfmBOoo1p2HxoRtWEP-snBnfTPp1JE5tlAvVEvEWNPs659ENJFHDpNg3",
      },
      {
        platform: "steam",
        label: "Steam Store",
        url: "https://store.steampowered.com/app/4005370/Maid_of_Sker_VR/",
      },
  ],
  },

"discounty": {
  summary: "Indie Game Porting Project to Multiple Console Platforms",
  headline: "",
  company: "Agate International",
  role: "QA Game Tester",
  duration: "-",
  genre: "Casual, Simulation",

  platforms: ["PS4", "PS5", "Xbox", "Nintendo Switch"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Discounty is an indie game with a narrative driven genre that combines shopkeeping and social simulation elements. It is set in a small town filled with stories and hidden secrets that gradually unfold as players complete various tasks. ",
  ],

  // 02 / WHAT I DID
  involvement: [
    "Handled console porting testing while working in parallel with developers",
    "Conducted end-to-end testing to ensure that content and features being developed by the development team were properly integrated and functioned correctly across all ported console platforms",
    "Do Compliance Test for Playstation Platform",
    "Act as a QA support for the Porting team throughout the project",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Paying close attention to development logs and version updates to keep track of changes and ensure the correct build was being tested.",
    "Conducting thorough regression testing, as game updates could affect gameplay mechanics, story progression, and potentially introduce new bugs.",
    "Improving time and task management, especially when handling multiple projects simultaneously while maintaining testing quality and meeting deadlines.",
  ],
// 04 / AREAS FOR IMPROVEMENT
  improvements: [],
  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "playstation",
        label: "PlayStation Store",
        url: "https://store.playstation.com/en-gb/product/EP4293-PPSA21990_00-DISCOUNTYSIEEPS5",
      },
      {
        platform: "nintendo",
        label: "Nintendo Store",
        url: "https://www.nintendo.com/us/store/products/discounty-switch/",
      },
      {
        platform: "xbox",
        label: "Xbox Store",
        url: "https://www.xbox.com/en-US/games/store/discounty/9mx2jr436qfw",
      },
  ],
  },

  "republic-of-pirates": {
  summary: "Feature Update for Map Generator and Balancing Map",
  headline: "",
  company: "Agate International",
  role: "Additional QA Game Tester",
  duration: "-",
  genre: "Real Time Strategy, Simulation",

  platforms: ["STEAM"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Republic of Pirates is a pirate themed game featuring island building elements and strategic naval battles. Build and expand your own pirate civilization across the islands. Manage resources, develop settlements, and strengthen your economy to support your growing empire. Expand your territory and establish dominance by conquering rival islands and engaging in naval battles against enemy ships. Recruit and train troops, build powerful fleets, and upgrade your ships to improve their strength and combat capabilities. Grow your influence, command your forces, and become the most powerful pirate empire across the seas.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "• Validating the new map implementation against design specifications to ensure accuracy",
    "• Conducting thorough collision testing throughout the map to verify proper object interactions.",
    "• Supporting resource balancing evaluation to maintain gameplay fairness and consistency",
    "• Discuss with the Game Designer and the development team to explore and evaluate the overall player experience (UX), including difficulty levels, in-game resource management, gameplay progression, balancing, and other gameplay-related aspects. The goal is to understand how these elements affect player experience, engagement, and overall game accessibility.",
      ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Learned how to design and balance gameplay across different difficulty levels to provide a fair and engaging player experience.",
    "Gained experience exploring the city building genre, which was relatively new to me.",
    "Developed a better understanding of resource management systems and how resources affect gameplay progression",
    "Learned how to evaluate gameplay progression, from building and developing settlements to expanding territories.",
    "Gained insights into balancing economic growth, military strength, and territorial expansion.",
    "Improved my understanding of player experience (UX), particularly how gameplay systems, difficulty, and mechanics influence player decisions.",
    "Learned the importance of collaboration and discussions with Game Designers and other team members when evaluating gameplay systems.",
    "Gained a better understanding of how different gameplay mechanics work together to create an engaging and cohesive experience.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  
  // 05 / RESULTS
  releaseLinks: [
       {
        platform: "steam",
        label: "Steam Store",
        url: "https://store.steampowered.com/app/2103470/Republic_of_Pirates/",
      },
  ],
  },

  "tormented-souls-2": {
  summary: "",
  headline: "",
  company: "Agate International",
  role: "Additional QA Game Tester",
  duration: "",
  genre: "Survival Horror, Puzzle, Adventure",

  platforms: ["PS5", "XBox"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "The game combines classic survival horror elements with modern gameplay mechanics, featuring exploration, inventory management, challenging puzzles, intense combat, and an alternate reality system that allows players to interact with different versions of the environment.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "In this project, I took on a supporting role as an Additional QA, assisting the main QA team throughout the development and testing process. I contributed by supporting test execution, performing additional coverage, verifying reported issues, performance testing, and helping the team identify potential bugs and regressions.",
  ],
  // 03 / WHAT I LEARNED
  learnings: [],

  // 04 / AREAS FOR IMPROVEMENT
  improvements: [],
  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "playstation",
        label: "PlayStation Store",
        url: "https://store.playstation.com/en-id/concept/10008744/",
      },
    
      {
        platform: "xbox",
        label: "Xbox Store",
        url: "https://www.xbox.com/en-US/games/store/tormented-souls-2/9MZ5L5TF8P55",
      },
  ],
  },

   "astra-virtue": {
    summary: "My First Gamification Project at Agate Internationaal",
    headline: "Where my game QA journey began.",
    company: "Agate International",
    role: "QA Game Tester",
    duration: "Approximately 4 month",
    genre: "Simulation, Gamification",
    platforms: ["WEB"],

    overview: [
      "Astra Virtue is a project by one of Indonesia’s leading companies, PT Astra International Tbk. This project focused on a virtual job fair, where applicants could create a personalized character using their personal data, similar to character creation in The Sims. Users were able to experience a new way of attending a job fair virtually and online. The project primarily revolved around the concept of Gamification.",
    ],

    involvement: [
      "• In this project, I had the opportunity to gain my first introduction to the fundamentals of **Gamification**, as it was my initial project within the Gamification division. Since there were two QAs assigned to this project, the tasks were divided: my mentor, Kak Vipha was responsible for conducting UAT with the client and testing APIs, while I was assigned to handle everything related to the game itself and Supported the creation of UAT documentation . This included reviewing game flow, UI/UX design, hall and character designs, and many more.",
      "• It was also my first experience being fully responsible for a set of tasks, which encouraged me to take the initiative in coordinating with both programmers and artists throughout the project.",
    ],

    learnings: [
      "Created test cases aligned with client requirements, as these test cases were also shared with the client",
      "Learned how to prepare clear and effective UAT documentation to ensure clients could easily understand the information presented",
      "Responsible for ensuring the quality of features and visuals within the Astra Virtue software",
      "Learned to analyze the root causes of bugs by reviewing error messages in the browser’s developer tools",
    ],

    improvements: [
      {
        title: "Understanding the game more thoroughly",
        description:
          "I wanted to improve the accuracy and breadth of my testing by spending more time with the game design documentation and exploratory testing. A stronger grasp of the UI/UX, gameplay flow, objectives, and overall experience would help me design more detailed test cases with wider coverage.",
      },
      {
        title: "Adapting to a new industry",
        description:
          "Because I was new to the game development industry, I needed to put in extra effort to learn its tools, workflows, and expectations. That learning curve motivated me to build a stronger foundation in game QA.",
      },
    ],

    // 05 / RESULTS — publicly available store pages, not confidential QA artifacts.
    releaseLinks: [
      {
        platform: "website",
        label: "WEBSITE",
        url: "https://career.astra.co.id/berita-artikel/berita-artikel-detail/118",
      },
    ],
  },


  "vidio-arcade": {
  summary: "Multiple Games for 1 Project",
  headline: "",
  company: "Agate International",
  role: "QA Game Tester",
  duration: "12 Months",
  genre: "Arcade, Mobile Application, Casual",

  platforms: ["MOBILE"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Vidio Arcade is a project by **Vidio**, a subsidiary of **PT Surya Citra Media Tbk (SCMA)**, which is part of the **Elang Mahkota Teknologi (EMTK) Group**. Vidio itself is a streaming platform that offers a wide range of content, including movies, TV series, television channels, sports broadcasts, and more.This project focused on creating a game feature where users could earn in-app currency or coins, which could later be exchanged for rewards similar to the concept of *Time Zone*. Centered on **Gamification**, the purpose of this game was to increase user engagement on the Vidio app while also encouraging players to purchase coins in order to access and enjoy the games available within the platform.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "• Handle four games in this project: Match Mania, Slice Frenzy, Pinball Royale, and Last Man Standing. Each of these games had its own unique aspects, including gameplay, UI/UX design, scoring systems, and more.",
    "• Learned how to test, handle, and troubleshoot APIs connecting the game to the backend, ensuring that in-game configurations and parameters were correctly synchronized with the settings defined in the Game Configuration Manager",
    "• Gained experience throughout the entire game development cycle from planning to maintenance. My responsibilities included ensuring that the game implementation aligned with the design documentation, covering elements such as art, gameplay, sound, scoring systems, and more. I also stepped up as the QA Team Lead for about two months to meet some urgent team needs",
    "• I had the chance to lead a UAT session with the client, which gave me several valuable first-time experiences. As part of my QA role, I was also tasked with testing the CMS (Content Management System), which involved backend testing for the games. In these games, players could also collect cards with different tiers. By gathering enough cards, players were able to redeem them for coins within the Vidio platform.",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Time and task management: Effectively prioritizing work based on urgency and impact, especially while managing four parallel game development tracks",
    "UAT documentation and client presentation: Developing clear UAT documents and presenting them to clients, which significantly improved my public speaking skills and ability to communicate information effectively.",
    "Adaptability and collaboration: Quickly adjusting to team changes while maintaining productive relationships with new team members.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  
  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "mobile",
        label: "Mobile App",
        url: "https://www.vidio.com/pages/download-vidio",
      },
  ],
  },

  "adobe-experience-manager": {
  summary: "First Project at WiseWires Co.Ltd",
  headline: "",
  company: "WiseWires Co.Ltd",
  role: "QA Engineer",
  duration: "3 Months",

  platforms: ["WEBSITE"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "The project initially utilized an AWS-based solution for content and data management. However, as the project requirements evolved, the architecture was transitioned to Adobe Experience Manager (AEM) to better support content management and content delivery needs.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "• Conducted QA testing for the content migration and transition from an AWS-based solution to Adobe Experience Manager (AEM).",
    "• Performed functional testing to ensure that the migrated content and features were working as expected in the new AEM environment.",
    "• Conducted regression testing to verify that existing functionalities were not adversely affected by the migration process.",
    "• Collaborated with developers and content managers to identify and resolve any issues or discrepancies during the migration process.",
    "• Compared content between the old AWS implementation and the new AEM implementation to identify missing, inconsistent, or incorrectly migrated data.",
    "• Documented and reported any issues found during testing, providing detailed information to facilitate resolution.",
    "• Reported and documented issues, inconsistencies, and migration-related defects, and collaborated with the development team to verify fixes..",
    "• Ensured that the migrated content and features met the project requirements and quality standards.",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Gained hands on experience in testing system and content architecture changes, particularly in ensuring data consistency and software stability during a platform migration..",
    "Communication and collaboration with International teams, as the project involved working with teams from different countries and time zones, which required effective communication and coordination.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "website",
        label: "Website",
      },
      
  ],
  },

    "samsung-website-maintenance-development": {
  summary: "Day to Day Maintenance and Development for Samsung Website",
  headline: "",
  company: "WiseWires Co.Ltd",
  role: "QA Engineer",
  duration: "Present",
  platforms: ["WEBSITE"],

  // 01 / PROJECT OVERVIEW
  overview: [
    "Contributed to a website development project for Samsung, focusing on implementing and maintaining web functionality while ensuring quality, usability, and alignment with project requirements. All project-related details are kept confidential in accordance with company policies.",
  ],

  // 02 / WHAT I DID
  involvement: [
    "• Conducted QA testing for website updates and new feature developments for Samsung’s website and e-commerce platform on various country code TLD.",
    "• Tested various e commerce functionalities, including product browsing, product details, pricing, promotions, and purchasing flows.",
    "• Verified UI/UX implementation across different pages and user flows to ensure the final implementation matched the approved designs and requirements also Tested responsive layouts to ensure the website provided a consistent experience across desktop, tablet, and mobile devices.",
  ],

  // 03 / WHAT I LEARNED
  learnings: [
    "Gained hands on experience in testing system and content architecture changes, particularly in ensuring data consistency and software stability during a platform migration..",
    "Communication and collaboration with International teams, as the project involved working with teams from different countries and time zones, which required effective communication and coordination.",
  ],

  // 04 / AREAS FOR IMPROVEMENT
  improvements: [
  ],
  // 05 / RESULTS
  releaseLinks: [
    {
        platform: "website",
        label: "Website",
      },
      
  ],
  },





};
