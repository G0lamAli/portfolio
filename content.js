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

  /* ---------- VIDEO WORK ----------
     In the "All" tab only the FIRST 6 videos show; the rest appear with
     "See all videos". Change the order to change what shows first.
     category: the filter button(s) this video shows under.
               One:  category: "Reels"
               More: category: ["Podcast", "Reels"]
               A NEW name automatically makes a NEW button.
     niche:   short label on the card (e.g. "Brand Film", "Motion Graphics")
     Play source — use ONE of these:
       file:    "assets/videos/name.mp4"        (video saved in the website folder)
       drive:   "GOOGLE_DRIVE_FILE_ID"          (file shared as "Anyone with the link")
       youtube: "YOUTUBE_VIDEO_ID"              (e.g. the part after watch?v=)
       hls:     "assets/videos/name/index.m3u8" (long videos split into pieces — ask Claude)
     vertical: true  for 9:16 reels
     before:  "assets/videos/name-ba.mp4"  (optional) adds a "Before / After" button                                      */
  showFirst: 6,
  // Order of the filter buttons (any new category is added at the end automatically)
  categories: ["Reels", "Podcast", "SaaS & Motion", "Documentary", "AI Video"],
  videos: [
    {
      title: "EVX — Brand Documentary",
      category: ["Documentary", "AI Video"],
      niche: "Brand Film",
      client: "EVX Bangladesh",
      length: "2:57",
      quality: "Made in 4K · 60fps",
      thumb: "assets/thumbs/evx-documentary.jpg",
      hls: "assets/videos/evx-documentary/index.m3u8",
      description: "A full brand film for an electric-bike company: from Dhaka's traffic and pollution to an electric future — vans, charging stations, boats, the app and the launch.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs", "Premiere Pro"]
    },
    {
      title: "The Importance of Sound Design",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:31",
      thumb: "assets/thumbs/pod-sound-design.jpg",
      file: "assets/videos/pod-sound-design.mp4",
      before: "assets/videos/pod-sound-design-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Topaz — Website Launch",
      category: "SaaS & Motion",
      niche: "Website Promo",
      client: "Topaz (my business)",
      length: "1:15",
      quality: "1080p",
      thumb: "assets/thumbs/topaz-website-launch.jpg",
      file: "assets/videos/topaz-website-launch.mp4",
      description: "SaaS-style launch video for my shop's new website — UI walkthrough, product search, checkout, payment options and order tracking."
    },
    {
      title: "Crypto Bot — Product Animation",
      category: "SaaS & Motion",
      niche: "Motion Graphics",
      client: "Motion Study",
      length: "0:10",
      thumb: "assets/thumbs/crypto-motion.jpg",
      file: "assets/videos/crypto-motion-graphic.mp4",
      description: "SaaS-style product animation with kinetic text, glowing UI and icons.",
      tools: ["After Effects"]
    },
    {
      title: "How Steve Jobs Saved Apple",
      category: ["SaaS & Motion", "Reels"],
      niche: "Storytelling",
      client: "Motion Study",
      vertical: true,
      length: "0:07",
      thumb: "assets/thumbs/steve-jobs-story.jpg",
      file: "assets/videos/steve-jobs-story.mp4",
      description: "Story-style motion design with a timeline and archive photos. Images belong to their owners.",
      tools: ["After Effects"]
    },
    {
      title: "Fuel Price Rising? — Ad",
      category: "AI Video",
      niche: "AI Ad",
      client: "EVX Bangladesh",
      length: "0:29",
      thumb: "assets/thumbs/evx-fuel-price.jpg",
      file: "assets/videos/evx-fuel-price.mp4",
      description: "Problem → solution ad: a rider shocked by fuel prices discovers EVX charging and rides away happy.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs"]
    },
    {
      title: "No Magic Pill",
      category: ["SaaS & Motion", "Reels"],
      niche: "Kinetic Type",
      client: "Motion Study",
      vertical: true,
      length: "0:10",
      thumb: "assets/thumbs/no-magic-pill.jpg",
      file: "assets/videos/no-magic-pill.mp4",
      description: "Bold kinetic typography for a short motivational reel.",
      tools: ["After Effects"]
    },
    // ----- shown after "See all videos" -----
    {
      title: "Edit Faster — Editor Tips",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:24",
      thumb: "assets/thumbs/pod-edit-faster.jpg",
      file: "assets/videos/pod-edit-faster.mp4",
      before: "assets/videos/pod-edit-faster-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "One Video, Five Months",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:17",
      thumb: "assets/thumbs/pod-one-video-five-months.jpg",
      file: "assets/videos/pod-one-video-five-months.mp4",
      before: "assets/videos/pod-one-video-five-months-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Control the Viewer's Emotions",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:19",
      thumb: "assets/thumbs/pod-viewer-emotions.jpg",
      file: "assets/videos/pod-viewer-emotions.mp4",
      before: "assets/videos/pod-viewer-emotions-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "The Offer Litmus Test",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:27",
      thumb: "assets/thumbs/pod-offer-litmus-test.jpg",
      file: "assets/videos/pod-offer-litmus-test.mp4",
      before: "assets/videos/pod-offer-litmus-test-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Silver vs Real Money",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:43",
      thumb: "assets/thumbs/pod-silver-real-money.jpg",
      file: "assets/videos/pod-silver-real-money.mp4",
      before: "assets/videos/pod-silver-real-money-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Perks of a Great Editing Team",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:49",
      thumb: "assets/thumbs/pod-editor-perks.jpg",
      file: "assets/videos/pod-editor-perks.mp4",
      before: "assets/videos/pod-editor-perks-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "What Went Wrong",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:45",
      thumb: "assets/thumbs/pod-what-went-wrong.jpg",
      file: "assets/videos/pod-what-went-wrong.mp4",
      before: "assets/videos/pod-what-went-wrong-ba.mp4",
      description: "Podcast clip turned into a vertical reel — captions with highlights, animated full-screen scenes and clean pacing. Footage belongs to its owners."
    },
    {
      title: "Podcast Reel",
      category: ["Podcast", "Reels"],
      niche: "Podcast",
      client: "Spec Edit",
      vertical: true,
      length: "0:19",
      thumb: "assets/thumbs/podcast-reel.jpg",
      file: "assets/videos/podcast-reel.mp4",
      description: "Talking-head reel with animated captions, word highlights and sketch-style cutaways. Footage belongs to its owners.",
      tools: ["Premiere Pro", "After Effects"]
    },
    {
      title: "EVX — Launch Teaser",
      category: "AI Video",
      niche: "Product Teaser",
      client: "EVX Bangladesh",
      length: "0:17",
      quality: "1080p · 60fps",
      thumb: "assets/thumbs/evx-bike-promo.jpg",
      file: "assets/videos/evx-launch-teaser.mp4",
      description: "A cinematic \"coming soon\" reveal — studio lighting, details and a speed-tunnel finish.",
      tools: ["Google Flow", "Veo 3", "After Effects"]
    },
    {
      title: "EVX — Mobile App Feature",
      category: "AI Video",
      niche: "App Promo",
      client: "EVX Bangladesh",
      length: "0:25",
      quality: "Made in 4K · 60fps",
      thumb: "assets/thumbs/evx-app.jpg",
      file: "assets/videos/evx-mobile-app.mp4",
      description: "Feature video for the EVX smart mobile platform — booking, tracking and fares.",
      tools: ["Google Flow", "Veo 3", "Premiere Pro"]
    },
    {
      title: "EVX — Delivery Riders",
      category: "AI Video",
      niche: "AI Ad",
      client: "EVX Bangladesh",
      length: "0:26",
      thumb: "assets/thumbs/evx-delivery.jpg",
      file: "assets/videos/evx-delivery.mp4",
      description: "AI ad showing EVX scooters working for delivery riders across the city.",
      tools: ["Google Flow", "Veo 3", "ElevenLabs"]
    }
  ],

  /* ---------- DESIGN WORK ---------- */
  designs: [
    // wide: true = landscape image (shown 2 per row). Others are square (3 per row).
    { title: "IEM Fest — Web Banner", client: "Topaz (my business)", kind: "Banner", image: "assets/designs/topaz-iem-fest-banner.jpg", wide: true },
    { title: "Magnetic Cable — Packaging Series (6 products)", client: "Mobixca", kind: "Packaging", image: "assets/designs/mobixca-packaging-4in1.webp", wide: true },
    { title: "Rain-Ready Ride", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-rain-ride.png" },
    { title: "120 KM, Zero Fuel", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-120km.png" },
    { title: "From the Bus to EVX", client: "EVX Bangladesh", kind: "Social ad", image: "assets/designs/evx-bus-to-scooty.png" }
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
    { group: "Video", title: "Short-form Reels", text: "Instagram, Facebook and TikTok reels with captions, pace and hooks that hold attention." },
    { group: "Video", title: "YouTube Editing", text: "Clean cuts, b-roll, titles, sound and colour for long-form videos." },
    { group: "Video", title: "Promo & Ad Videos", text: "Product and brand ads for businesses — from idea to final export." },
    { group: "Video", title: "AI Video Production", text: "AI-generated scenes, voices and music with Google Flow, Veo 3 and ElevenLabs." },
    { group: "Video", title: "Motion Graphics", text: "Animated text, logos, explainers and product animations." },
    { group: "Video", title: "Podcast Editing", text: "Talking-head clips with animated captions and cutaways." },
    { group: "Design", title: "Social Media Design", text: "Posts, ads and carousels in English and Bangla." },
    { group: "Design", title: "Banners & Posters", text: "Web banners, sale posters and event graphics." },
    { group: "Design", title: "Photo Editing", text: "Retouching, background removal and colour correction." }
  ],
  pricingNote: "Every project is different — message me for a free quote.",

  tools: ["Premiere Pro", "After Effects", "Photoshop", "Illustrator", "Canva", "Google Flow", "Veo 3", "ElevenLabs", "Claude", "Antigravity"],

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

  research: [
    "Explainable Deep Learning for Multi-Crop Leaf Disease Classification — IEEE QPAIN 2026",
    "Federated & Explainable ML for Intrusion Detection in IIoT — ICECTE 2026",
    "Deep Spatio-Sequential Feature Fusion for Malware Family Classification — PECCII 2026"
  ],

  languages: ["Bangla", "English", "Hindi"]
};
