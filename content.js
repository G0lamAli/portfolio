/* =====================================================================
   YOUR WEBSITE CONTENT — edit this file to change the website.
   (Apnar website-er shob lekha ekhane. Ei file change korlei site change hobe.)

   RULES (niyom):
   1. Only change the text inside "quotes".
   2. Keep every comma ( , ) and bracket ( { } [ ] ) as it is.
   3. Save the file, then refresh the browser.
   See EDIT-GUIDE.md for examples.
   ===================================================================== */

window.SITE = {

  /* ---------- BASIC INFO ---------- */
  name: "Golam Ali",
  role: "Video Editor & Visual Content Creator",
  location: "Chattogram, Bangladesh",
  available: true,                       // true = shows "Available worldwide · Remote"
  photo: "assets/photo/golam-editor.jpg",

  // Big headline. The second part is shown in colour.
  headline: ["I edit videos that make brands ", "look good."],
  intro: "Video editor and visual content creator based in Bangladesh, working with clients worldwide. I make brand films, AI videos, reels, motion graphics and social media designs — fast, with an AI-powered workflow.",

  /* ---------- CONTACT ---------- */
  contact: {
    whatsapp: "8801623886096",           // country code + number, no + or spaces
    email: "golam.alii@outlook.com",
    linkedin: "https://www.linkedin.com/in/golam-ali-27540a131",
    // Personal accounts (shown in the Contact section)
    instagram: "https://www.instagram.com/golam.aliii/",
    facebook: "https://www.facebook.com/golam.alii/",
    telegram: "https://t.me/Gm_Babu"
  },

  // Brands shown in the "Worked with" strip
  brands: ["EVX Bangladesh", "Mobixca", "Brain Machine AI", "Topaz"],

  /* ---------- SHOWREEL ----------
     When your showreel is ready, put the file in assets/videos/ and write its
     path here, e.g. "assets/videos/showreel.mp4". A "Watch showreel" button
     then appears at the top of the site. Leave "" to hide it.            */
  showreel: "assets/videos/showreel.mp4?v=2",

  /* ---------- VIDEO WORK ----------
     The page sorts videos automatically:
       - the FIRST wide video is the big featured one
       - the next 2 wide videos sit next to it
       - vertical reels (vertical: true) go in the "Short-form" row
       - animations (vertical: true, motion: true) go in the "Motion Graphics" row
       - long podcasts / documentaries (longform: true) go in the "Long-form" row
       - other wide videos go in the row under it
     Change the order here to change what shows first.
     Play source — use ONE of these:
       file:    "assets/videos/name.mp4"        (video saved in the website folder)
       drive:   "GOOGLE_DRIVE_FILE_ID"          (file shared as "Anyone with the link")
       youtube: "YOUTUBE_VIDEO_ID"              (e.g. the part after watch?v=)
       hls:     "assets/videos/name/index.m3u8" (long videos split into pieces — ask Claude)
     vertical: true  for 9:16 reels
     preview:  3-second silent clip that plays when the mouse is on the card (ask Claude)
     before:   "assets/videos/name-ba.mp4"  (optional) adds a "Before / After" button   */
  videos: [
    {
      title: "EVX — Brand Documentary",
      client: "EVX Bangladesh",
      length: "2:57",
      quality: "Made in 4K · 60fps",
      thumb: "assets/thumbs/evx-documentary.jpg",
      preview: "assets/previews/evx-documentary.mp4",
      hls: "assets/videos/evx-documentary/index.m3u8",
      description: "A full brand film for an electric-bike company: from Dhaka's traffic and pollution to an electric future — vans, charging stations, boats, the app and the launch.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs", "Premiere Pro"]
    },
    {
      title: "How Bangladesh Came to Dress the World — Documentary",
      client: "Own project · YouTube explainer",
      longform: true,
      length: "8:30",
      thumb: "assets/thumbs/bangladesh-dress-the-world.jpg",
      preview: "assets/previews/bangladesh-dress-the-world.mp4",
      hls: "assets/videos/bangladesh-dress-the-world/index.m3u8",
      description: "A Johnny Harris / Vox-style documentary in 7 chapters: from $144 thousand of clothing exports in 1976 to nearly $40 billion today, the Korean deal that started it, Rana Plaza, and the next test. Researched and scripted, with every figure checked against sources (UN Comtrade, WTO, BGMEA, ILO). All maps, charts and visuals made in code; AI narration.",
      tools: ["Three.js", "Canvas", "Neural TTS", "FFmpeg"]
    },
    {
      title: "From Invisible to Unforgettable — Vinh Giang × Raj Shamani",
      client: "Spec Edit",
      longform: true,
      length: "10:37",
      thumb: "assets/thumbs/vinh-giang-longform.jpg",
      preview: "assets/previews/vinh-giang-longform.mp4",
      hls: "assets/videos/vinh-giang-longform/index.m3u8",
      description: "A 2.5-hour podcast (Vinh Giang on Figuring Out with Raj Shamani) cut into a 10-minute story: a cold-open hook, 10 chapters, kinetic captions, lower-thirds, about 20 custom motion graphics, punch-in zooms, sound design and a music bed mixed to -14 LUFS. Spec edit · footage © Figuring Out / Raj Shamani.",
      tools: ["HyperFrames", "WhisperX", "FFmpeg"]
    },
    {
      title: "A Million Ways to Make a Million — Clean Style",
      client: "Spec Edit",
      clientLink: "https://www.youtube.com/watch?v=EfzHy1ruPV4",
      linkLabel: "Original video (CC BY)",
      longform: true,
      length: "10:43",
      thumb: "assets/thumbs/million-ways-clean.jpg",
      preview: "assets/previews/million-ways-clean.mp4",
      hls: "assets/videos/million-ways-clean/index.m3u8",
      description: "A 21-minute talking-head video recut for retention: a new hook, 9 chapters, jump cuts, punch-in zooms, word-by-word captions, pop-up graphics and sound design. This version has a bright, friendly look with pastel cards. Original video by The Mindset Mentor Podcast (Rob Dial), CC BY, shortened and re-edited. Not affiliated with or endorsed by Rob Dial.",
      tools: ["HyperFrames", "FFmpeg"]
    },
    {
      title: "A Million Ways to Make a Million — Cinematic Style",
      client: "Spec Edit",
      clientLink: "https://www.youtube.com/watch?v=EfzHy1ruPV4",
      linkLabel: "Original video (CC BY)",
      longform: true,
      length: "10:43",
      thumb: "assets/thumbs/million-ways-cinematic.jpg",
      preview: "assets/previews/million-ways-cinematic.mp4",
      hls: "assets/videos/million-ways-cinematic/index.m3u8",
      description: "The same cut in a second look, to show style range: dark cinematic grade, silver and gold type, and dark glass cards. Original video by The Mindset Mentor Podcast (Rob Dial), CC BY, shortened and re-edited. Not affiliated with or endorsed by Rob Dial.",
      tools: ["HyperFrames", "FFmpeg"]
    },
    {
      title: "Binance Wallet Gacha — Christmas",
      client: "Creator contest entry",
      vertical: true,
      motion: true,
      length: "0:24",
      thumb: "assets/thumbs/binance-gacha.jpg",
      preview: "assets/previews/binance-gacha.mp4",
      file: "assets/videos/binance-gacha.mp4",
      description: "3D Christmas animation made for the Binance Wallet Christmas creator contest (#BinanceWalletChristmas) — a snow-globe gacha machine, a graded trading-card reveal and kinetic captions. AI + animation; voice by ElevenLabs. Not an official Binance ad."
    },
    {
      title: "Tokenized Securities — Christmas",
      client: "Creator contest entry",
      vertical: true,
      motion: true,
      length: "0:32",
      thumb: "assets/thumbs/binance-tokenized-securities.jpg",
      preview: "assets/previews/binance-tokenized-securities.mp4",
      file: "assets/videos/binance-tokenized-securities.mp4",
      description: "A \"Dear Santa\" story explainer for the Binance Wallet Christmas creator contest — 3D gifts, animated app screens, a trading-hours ring and a glowing Wall Street finale. AI + animation; voice by ElevenLabs. Not an official Binance ad."
    },
    {
      title: "Umrah 2027 Packages — Promo",
      client: "Rafraf Hajj Kafela",
      clientLink: "https://www.facebook.com/rafrafhajjkafela",
      vertical: true,
      motion: true,
      length: "1:16",
      thumb: "assets/thumbs/rafraf-umrah-2027.jpg",
      preview: "assets/previews/rafraf-umrah-2027.mp4",
      file: "assets/videos/rafraf-umrah-2027.mp4",
      description: "Bangla motion-graphics promo for a Hajj & Umrah travel agency — package cards, boarding-pass group dates, an animated checklist and a WhatsApp call to action. Fully animated, no footage."
    },
    {
      title: "Crypto Trading Bot — SaaS Promo",
      client: "Motion Study",
      motion: true,
      length: "0:10",
      thumb: "assets/thumbs/saas-crypto-bot.jpg",
      preview: "assets/previews/saas-crypto-bot.mp4",
      file: "assets/videos/saas-crypto-bot.mp4",
      description: "SaaS-style product animation — kinetic type, glowing UI pills and a fast, punchy reveal. Fully animated, no footage."
    },
    {
      title: "The 3-Second Rule",
      client: "Spec Edit",
      vertical: true,
      length: "0:39",
      thumb: "assets/thumbs/reel-3-second-rule.jpg",
      preview: "assets/previews/reel-3-second-rule.mp4",
      file: "assets/videos/reel-3-second-rule.mp4",
      before: "assets/videos/reel-3-second-rule-ba.mp4",
      description: "Cognitive-load explainer — lime kinetic captions, full-screen 3D scenes and a punchy hook. Footage belongs to its owners."
    },
    {
      title: "Stop Wasting Money in Dubai",
      client: "Spec Edit",
      vertical: true,
      length: "0:41",
      thumb: "assets/thumbs/reel-dubai-money.jpg",
      preview: "assets/previews/reel-dubai-money.mp4",
      file: "assets/videos/reel-dubai-money.mp4",
      before: "assets/videos/reel-dubai-money-ba.mp4",
      description: "Lifestyle money-tips reel — wine-red palette, photo-print scenes and price call-outs. Footage belongs to its owners."
    },
    {
      title: "Discipline Beats Motivation",
      client: "Spec Edit",
      vertical: true,
      length: "1:06",
      thumb: "assets/thumbs/reel-discipline.jpg",
      preview: "assets/previews/reel-discipline.mp4",
      file: "assets/videos/reel-discipline.mp4",
      before: "assets/videos/reel-discipline-ba.mp4",
      description: "Motivational talking head — bold keyword captions, cinematic B-roll and sound design. Footage belongs to its owners."
    },
    {
      title: "The Fight Against Yourself",
      client: "Spec Edit",
      vertical: true,
      length: "0:43",
      thumb: "assets/thumbs/reel-trading-mind.jpg",
      preview: "assets/previews/reel-trading-mind.mp4",
      file: "assets/videos/reel-trading-mind.mp4",
      before: "assets/videos/reel-trading-mind-ba.mp4",
      description: "Trading-mindset reel — dark editorial look, serif captions and chart graphics. Footage belongs to its owners."
    },
    {
      title: "Your Product Is Everything",
      client: "Spec Edit",
      vertical: true,
      length: "0:33",
      thumb: "assets/thumbs/reel-product-is-everything.jpg",
      preview: "assets/previews/reel-product-is-everything.mp4",
      file: "assets/videos/reel-product-is-everything.mp4",
      before: "assets/videos/reel-product-is-everything-ba.mp4",
      description: "Clothing-brand advice — collage scenes on paper texture and highlighted keywords. Footage belongs to its owners."
    },
    {
      title: "3 Ways to Level Up as an Editor",
      client: "Spec Edit",
      vertical: true,
      length: "0:21",
      thumb: "assets/thumbs/reel-editor-tips.jpg",
      preview: "assets/previews/reel-editor-tips.mp4",
      file: "assets/videos/reel-editor-tips.mp4",
      before: "assets/videos/reel-editor-tips-ba.mp4",
      description: "Editor tips — UI-style cards, keyboard-shortcut graphics and fast pacing. Footage belongs to its owners."
    },
    {
      title: "We're Hiring Editors",
      client: "Spec Edit",
      vertical: true,
      length: "0:37",
      thumb: "assets/thumbs/reel-hiring-editors.jpg",
      preview: "assets/previews/reel-hiring-editors.mp4",
      file: "assets/videos/reel-hiring-editors.mp4",
      before: "assets/videos/reel-hiring-editors-ba.mp4",
      description: "Agency hiring reel — warm gold palette, numbered points and pill highlights. Footage belongs to its owners."
    },
    {
      title: "Never Do These 3 Things",
      client: "Spec Edit",
      vertical: true,
      length: "0:40",
      thumb: "assets/thumbs/reel-never-do-this.jpg",
      preview: "assets/previews/reel-never-do-this.mp4",
      file: "assets/videos/reel-never-do-this.mp4",
      before: "assets/videos/reel-never-do-this-ba.mp4",
      description: "Viral-content tips — teal glow captions and full-screen motion scenes. Footage belongs to its owners."
    },
    {
      title: "Nexus — Hiring Video Editors",
      client: "Spec Edit",
      vertical: true,
      length: "1:11",
      thumb: "assets/thumbs/reel-nexus-hiring.jpg",
      preview: "assets/previews/reel-nexus-hiring.mp4",
      file: "assets/videos/reel-nexus-hiring.mp4",
      before: "assets/videos/reel-nexus-hiring-ba.mp4",
      description: "Company hiring video — gold premium look, stat counters and perk cards. Footage belongs to its owners."
    },
    {
      title: "What Went Wrong",
      client: "Spec Edit",
      vertical: true,
      length: "0:45",
      thumb: "assets/thumbs/pod-what-went-wrong.jpg",
      preview: "assets/previews/pod-what-went-wrong.mp4",
      file: "assets/videos/pod-what-went-wrong.mp4",
      before: "assets/videos/pod-what-went-wrong-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Topaz — Website Launch",
      client: "Topaz (my business)",
      length: "1:15",
      quality: "1080p",
      thumb: "assets/thumbs/topaz-website-launch.jpg",
      preview: "assets/previews/topaz-website-launch.mp4",
      file: "assets/videos/topaz-website-launch.mp4",
      description: "SaaS-style launch video for my shop's new website — UI walkthrough, product search, checkout, payment options and order tracking."
    },
    {
      title: "Fuel Price Rising? — Ad",
      client: "EVX Bangladesh",
      length: "0:29",
      thumb: "assets/thumbs/evx-fuel-price.jpg",
      preview: "assets/previews/evx-fuel-price.mp4",
      file: "assets/videos/evx-fuel-price.mp4",
      description: "Problem → solution ad: a rider shocked by fuel prices discovers EVX charging and rides away happy.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs"]
    },
    {
      title: "No Magic Pill",
      client: "Motion Study",
      vertical: true,
      motion: true,
      length: "0:10",
      thumb: "assets/thumbs/no-magic-pill.jpg?v=2",
      preview: "assets/previews/no-magic-pill.mp4",
      file: "assets/videos/no-magic-pill.mp4",
      description: "Bold kinetic typography for a short motivational reel.",
      tools: ["After Effects"]
    },
    {
      title: "EVX — Launch Teaser",
      client: "EVX Bangladesh",
      length: "0:17",
      quality: "1080p · 60fps",
      thumb: "assets/thumbs/evx-bike-promo.jpg",
      preview: "assets/previews/evx-launch-teaser.mp4",
      file: "assets/videos/evx-launch-teaser.mp4",
      description: "A cinematic \"coming soon\" reveal — studio lighting, details and a speed-tunnel finish.",
      tools: ["Google Flow", "Veo 3", "After Effects"]
    },
    {
      title: "EVX — Mobile App Feature",
      client: "EVX Bangladesh",
      length: "0:25",
      quality: "Made in 4K · 60fps",
      thumb: "assets/thumbs/evx-app.jpg",
      preview: "assets/previews/evx-mobile-app.mp4",
      file: "assets/videos/evx-mobile-app.mp4",
      description: "Feature video for the EVX smart mobile platform — booking, tracking and fares.",
      tools: ["Google Flow", "Veo 3", "Premiere Pro"]
    },
    {
      title: "EVX — Delivery Riders",
      client: "EVX Bangladesh",
      length: "0:26",
      thumb: "assets/thumbs/evx-delivery.jpg",
      preview: "assets/previews/evx-delivery.mp4",
      file: "assets/videos/evx-delivery.mp4",
      description: "AI ad showing EVX scooters working for delivery riders across the city.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs"]
    }
  ],

  /* ---------- DESIGN WORK ---------- */
  designs: [
    // wide: true = landscape image (shown 2 per row). Others are square (3 per row).
    { title: "IEM Fest — Web Banner", client: "Topaz (my business)", kind: "Banner", image: "assets/designs/topaz-iem-fest-banner.webp", wide: true },
    { title: "Magnetic Cable — Packaging Series (6 products)", client: "Mobixca", kind: "Packaging", image: "assets/designs/mobixca-packaging-4in1.webp", wide: true },
    { title: "Rain-Ready Ride", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-rain-ride.webp" },
    { title: "120 KM, Zero Fuel", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-120km.webp" },
    { title: "From the Bus to EVX", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-bus-to-scooty.webp" }
  ],

  /* ---------- BIKE CHANNEL ---------- */
  channel: {
    name: "Optimus XBlade",
    about: "My personal riding channel — bikes, roads and moods. I plan, shoot, edit and post every video myself, in my own style.",
    instagram: "https://www.instagram.com/bladex_prime/",
    facebook: "https://www.facebook.com/bladeX.prime",
    // Videos shown in this section. platform: "Instagram" or "Facebook"
    // link = the post on Instagram/Facebook (optional)
    videos: [
      { title: "Beach Run", platform: "Instagram", length: "0:15",
        thumb: "assets/thumbs/bike-beach-run.jpg", file: "assets/videos/bike-beach-run.mp4",
        link: "https://www.instagram.com/reel/DgPVXAWz61G/" },
      { title: "Into the Fog", platform: "Instagram", length: "0:28",
        thumb: "assets/thumbs/bike-into-the-fog.jpg", file: "assets/videos/bike-into-the-fog.mp4",
        link: "https://www.instagram.com/reel/DehnfNbzz3K/" },
      { title: "Who I Was", platform: "Instagram", length: "0:29",
        thumb: "assets/thumbs/bike-who-i-was.jpg", file: "assets/videos/bike-who-i-was.mp4",
        link: "https://www.instagram.com/reel/DbQ7HZSTUig/" }
    ]
  },

  /* ---------- SERVICES ---------- */
  services: [
    { title: "Short-form & Podcast Clips", text: "Reels, Shorts and TikToks with animated captions, cutaways and hooks that hold attention." },
    { title: "YouTube Editing", text: "Clean cuts, b-roll, titles, sound design and colour for long-form videos." },
    { title: "Brand Films & Ads", text: "Product ads and brand films from idea to final export — with AI-generated scenes and voices when it fits." },
    { title: "Motion Graphics", text: "Animated text, logos, UI walkthroughs and SaaS-style product promos." }
  ],
  // One line under the services
  alsoDo: "Also: social media design, banners, packaging and photo editing.",

  // "How I work" — 3 steps
  process: [
    { title: "Send your footage & brief", text: "Share your raw files, references and deadline — Google Drive, WeTransfer, whatever is easy." },
    { title: "I edit the first cut", text: "You get a first version to review, with captions, music and sound design in place." },
    { title: "Revise & deliver", text: "We refine it together, then you get final files ready for every platform." }
  ],
  pricingNote: "Every project is different — message me for a free quote.",

  // Tools, in labelled groups. Add a new group by copying one line.
  tools: [
    { group: "Editing & Design", items: ["Premiere Pro", "After Effects", "CapCut", "Photoshop", "Illustrator", "Canva"] },
    { group: "AI Video Workflow", items: ["Google Flow", "Veo 3", "Image-to-Video", "ElevenLabs", "Topaz Video AI", "Claude", "ChatGPT", "Gemini", "HyperFrames", "Antigravity"] }
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: [
    {
      role: "Founder",
      org: "Topaz — Mobile Phone & Tech Accessories",
      period: "Oct 2026 – Present",
      points: ["Run my own retail business in Chattogram", "Design the shop's banners, posts and promotions"]
    },
    {
      role: "Designer & Digital Marketing",
      org: "Mobixca",
      period: "Mar 2026 – May 2026",
      points: ["Designed a 6-product packaging series", "Handled social media", "Shopify website SEO and product descriptions"]
    },
    {
      role: "Digital Marketing",
      org: "Brain Machine AI",
      period: "Apr 2025 – Sep 2025",
      points: ["Created AI videos and social posts for EVX Bangladesh", "Managed social media and online platforms", "Supported campaign execution and reporting"]
    }
  ],

  education: {
    degree: "BSc in Computer Science & Engineering",
    school: "University of Science and Technology Chittagong (USTC)",
    period: "2022 – 2025"
  },

  // Published papers (link = the IEEE Xplore page)
  research: [
    { title: "Explainable Deep Learning for Multi-Crop Leaf Disease Classification — IEEE QPAIN 2026", link: "https://ieeexplore.ieee.org/document/11545728" },
    { title: "Federated & Explainable ML for Intrusion Detection in IIoT — ICECTE 2026", link: "https://ieeexplore.ieee.org/document/11429379" },
    { title: "Deep Spatio-Sequential Feature Fusion for Malware Family Classification — PECCII 2026", link: "https://ieeexplore.ieee.org/document/11661954" }
  ],

  languages: ["Bangla", "English", "Hindi"]
};
