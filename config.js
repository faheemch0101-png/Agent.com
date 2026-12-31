/*  AGENT website settings. Sirf is file ko edit karein.
    Quotes (" ") aur commas apni jagah rehne dein. */
window.AGENT_CONFIG = {
  // Country code ke saath, + aur spaces ke baghair
  whatsappNumber: "923068134520",
  whatsappMessage: "Hello AGENT, I would like to discuss a project.",

  // Khali chhorein to website par nazar nahi aayega
  contact: { phone: "+92 306 8134520", email: "", instagram: "", facebook: "", tiktok: "", youtube: "" },

  founder: "Faheem Chuhadry",

  // Google Analytics ID (G-XXXXXXXXXX). Khali = analytics band
  gaId: "",

  faq: [
    ["What services do you offer?", "Design and video, customer support and social media, business and team help, and websites and apps."],
    ["How do I start?", "Fill in the form or message us on WhatsApp, and tell us what you need."],
    ["How much does it cost?", "It depends on the work. Share your requirements and we will discuss the price before starting."],
    ["How long does it take?", "It depends on the size of the task. We agree on a timeline before work begins."],
    ["Can I get help with just one task?", "Yes. You can ask for a single task or ongoing support."]
  ],

  /* Sirf ASLI client ke alfaz, unki ijazat se. Khali ho to section chhupa rahta hai.
     { quote: "...", name: "...", role: "..." } */
  testimonials: [],

  hero: {
    title: "WE ARE AGENT.",
    text: "Creative Solutions. Digital Excellence. Business Growth."
  },

  about: {
    title: "More Than Just A Digital Agency.",
    paragraphs: ["Design, support, social media and tech help in one place. Tell us what you need once."]
  },

  why: [
    ["One place", "Many services, one contact."],
    ["Direct chat", "Talk to us on WhatsApp."],
    ["Flexible", "One task or ongoing help."]
  ],

  steps: [["Explore"], ["Contact"], ["Discuss"], ["Start"]],

  contactSection: {
    title: "LET'S WORK TOGETHER.",
    text: "Have a project in mind? Let's discuss how AGENT can help."
  },

  /* Portfolio: asli kaam ho to yahan add karein, section khud nazar aa jayega.
     { title: "Project name", category: "Logo Design", description: "Short detail",
       image: "images/work1.jpg", alt: "Tasveer mein kya hai", link: "https://..." }  */
  portfolio: [],

  // icon: design, support, store, tech
  services: [
    { name: "Design & Video", icon: "design", intro: "Make your brand look good.",
      items: ["Video, Reels & Shorts editing", "Logo & brand identity", "Thumbnails & social graphics", "Promo & gaming content"] },
    { name: "Support & Social", icon: "support", intro: "Keep customers and followers looked after.",
      items: ["Customer support & WhatsApp replies", "Instagram, TikTok & Facebook", "Content planning & strategy", "Community management & virtual assistant"] },
    { name: "Business & Team", icon: "store", intro: "Run your work smoothly.",
      items: ["Online store, products & orders", "Business research & startup guidance", "Personal business consultation", "Workers, freelancers & staff sourcing"] },
    { name: "Websites & Apps", icon: "tech", intro: "Get your idea online.",
      items: ["Websites & landing pages", "Basic app development", "APK testing", "Content updates & project coordination"] }
  ]
};
