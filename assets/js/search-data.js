// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "post-half-life-animation",
        
          title: "half-life animation",
        
        description: "Exploring animation in Blender",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/half-life-animation/";
          
        },
      },{id: "post-how-to-use-subtree",
        
          title: "how to use subtree",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/how-to-use-subtree/";
          
        },
      },{id: "post-intd-450-game-development-learning-plan",
        
          title: "INTD 450 Game Development Learning Plan",
        
        description: "2025 Jan - Apr",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/learning_plan_450/";
          
        },
      },{id: "post-first-music-producing",
        
          title: "first music producing",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/first_music_producing/";
          
        },
      },{id: "post-clique-based-abstraction",
        
          title: "clique-based abstraction",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/clique-based-abstraction/";
          
        },
      },{id: "post-a-search-proof",
        
          title: "A* search proof",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/A_star_proof/";
          
        },
      },{id: "post-growth-of-functions",
        
          title: "growth of functions",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/growth-of-functions/";
          
        },
      },{id: "post-l-39-hospital-39-s-rule",
        
          title: "l&#39;hospital&#39;s rule",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/l'hospital's-rule/";
          
        },
      },{id: "post-building-pyramids-kattis",
        
          title: "building pyramids - kattis",
        
        description: "Attemp to mathematically approach to the question",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/building-pyramids/";
          
        },
      },{id: "post-char-c-39-abc-39-and-interesting-behavior-with-printf",
        
          title: "char* c = &#39;abc&#39; and interesting behavior with printf",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/interesting-behavior-with-printf/";
          
        },
      },{id: "post-tf-keras-utils-plot-model-module-39-pydot-39-has-no-attribute-39-invocationexception-39",
        
          title: "tf.keras.utils.plot_model Module &#39;pydot&#39; has no attribute &#39;InvocationException&#39;",
        
        description: "fix?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tf.keras.utils.plot_model-pydot-error/";
          
        },
      },{id: "news-outstanding-story-award-during-cmput250-sparkles-smile",
          title: 'Outstanding Story Award during CMPUT250 :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-1st-place-in-the-cmput350-starcraft-2-bot-tournament-sparkles",
          title: '1st place in the CMPUT350 Starcraft 2 bot tournament :sparkles:',
          description: "",
          section: "News",},{id: "news-smoothest-development-practices-award-during-intd450-sparkles",
          title: 'Smoothest Development Practices Award during INTD450 :sparkles:',
          description: "",
          section: "News",},{id: "projects-missing-or-dead",
          title: 'Missing Or Dead',
          description: "Adventure, narrative &amp; interactive Unity game - 2024",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_MissingOrDead/";
            },},{id: "projects-ued-bot",
          title: 'UED Bot',
          description: "Starcraft 2 Bot with C++ - 2024",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_UEDBot/";
            },},{id: "projects-test-zero",
          title: 'Test Zero',
          description: "2D Roguelite, cyberpunk, shooter-platformer Unity game - 2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_TestZero/";
            },},{id: "projects-toei-kyoto-studio-park-project",
          title: 'Toei Kyoto Studio Park Project',
          description: "Restoration of the demolished site developed in Unity 2025 - Ongoing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_ToeiStudio/";
            },},{id: "projects-sound-heist",
          title: 'Sound Heist',
          description: "Alberta Game Jam - 2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_SoundHeist/";
            },},{id: "projects-urban-explorer",
          title: 'Urban Explorer',
          description: "Scream Jam - 2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_UrbanExplorer/";
            },},{id: "projects-just-purchased-a-farm-but",
          title: 'Just Purchased a Farm But...',
          description: "PlayDate Development with C - 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_JPFB/";
            },},{id: "projects-crowd-simulation-csim",
          title: 'Crowd Simulation (CSIM)',
          description: "Exploring GPU-accelerated crowd simulation using Position-Based Dynamics (PBD) and a novel density-driven Level-of-Detail (LOD) system - 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_CSIM/";
            },},{id: "projects-poker-face",
          title: 'Poker Face',
          description: "Global Game Jam - 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_PokerFace/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%72%68%6F%6F%39%34@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hrhoo", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hrho", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
