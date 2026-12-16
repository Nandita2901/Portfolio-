/* =====================================================================
   YOUR PORTFOLIO CONTENT
   This is the only file you need to edit to change what the site says.
   - Text goes between quotes: "like this". If your text has a " inside,
     write \" instead.
   - Leave a field as "" (empty) to hide it on the site.
   - To add a project, testimonial or job, copy one { ... } block,
     paste it after the last one, and put a comma between blocks.
   - Images: put the file in the img/ folder and write "img/your-file.jpg".
   ===================================================================== */

window.CONTENT = {

  /* ---------- About you ---------- */
  name: "Nandita Nair",
  role: "Strategic Designer",            // shown under the headline
  location: "Bengaluru",
  email: "nanditaunairwork@gmail.com",

  // The big headline. Wrap a word in <i> </i> to make it orange and italic.
  heroTitle: "Building a world where <br><i>needs</i> shine",

  /* ---------- Featured work ----------
     Each project:
       title, summary (one or two lines on the card), tags, year,
       change  = one line on what it changes for people,
       color   = card background,
       art     = "system", "cards" or "matrix" (built-in drawings),
                 or an image path like "img/lesson-planner.jpg",
       outcome = one line, shown in the case study,
       sections = the case study itself: a list of { heading, text },
       images  = optional pictures in the case study: { src, alt }   */
  projects: [
    {
      title: "One design system for an insurer's legacy tools",
      summary: "Brought several old mainframe applications into one consistent design for the company's own employees, and built the design system behind it.",
      tags: ["Design systems", "Enterprise UX"],
      year: "",
      color: "#C9A24B",
      art: "system",
      change: "Employees get one clear way of working instead of relearning every screen.",
      outcome: "Developers built a screen in half a day instead of two, about 4× faster, and these apps became the only consistent ones in the company.",
      nda: "Under NDA. Company and screens are anonymised.",
      sections: [
        { heading: "The problem", text: "Employees worked across several legacy mainframe applications that each looked and behaved differently, so every task meant relearning the screen." },
        { heading: "What I did", text: "As part of the UX team, I created the design system that unified these applications into one design: shared components, patterns and rules that developers could build from directly." },
        { heading: "The hardest call", text: "Fewer clicks versus making people recheck what they typed. Speed and accuracy pulled in different directions. I kept confirmations only for high-risk tasks, added preview buttons and inline validation, and tested the flows with users." },
        { heading: "Outcome", text: "A screen took 0.5 days to build instead of 2. The applications were consistent with each other, which other apps in the company were not." }
      ],
      images: []
    },
    {
      title: "An AI lesson planner for first-time volunteer teachers",
      summary: "A phone-first AI assistant that helps volunteers for an education NGO plan their own lesson, one question at a time.",
      tags: ["AI product", "Conversation design"],
      year: "2026",
      color: "#9A4E27",
      art: "cards",
      change: "Volunteers walk into class prepared, so children get a better lesson.",
      outcome: "Volunteers tested it on their phones and reached finished, time-fitted lesson plans. Their first feedback reshaped it: shorter chat, more detailed plan.",
      nda: "",
      sections: [
        { heading: "The problem", text: "First-time volunteer teachers were turning up to class unprepared and overwhelmed." },
        { heading: "What I did", text: "I designed and built a conversational AI that helps a volunteer plan their own lesson. It asks one question at a time because volunteers use phones, and it asks for the volunteer's own idea before it suggests anything." },
        { heading: "Key decisions", text: "It helps them plan; it doesn't plan for them. Every activity works in a low-resource classroom. Every plan fits the real class time. No children's names or individual stories ever go in." },
        { heading: "Outcome", text: "Tested with volunteers on phones. The first feedback was \"too long, and not detailed enough\", so the chat got shorter and the plan got more detailed." }
      ],
      images: []
    },
    {
      title: "Helping freshers learn from the people around them",
      summary: "Currently exploring. Freshers at large companies sit next to experienced people but rarely learn from them. Why, and what would make it easy?",
      tags: ["Strategy", "Research"],
      year: "In progress",
      color: "#E9E1D8",
      art: "matrix",
      change: "Knowledge that already sits in a company reaches the people who need it.",
      outcome: "In progress. I'm researching this now and will share what I learn.",
      nda: "Anonymised.",
      sections: [
        { heading: "What I noticed", text: "A company is full of experienced professionals and new freshers. Freshers could learn a lot from them, but it rarely happens." },
        { heading: "Why it doesn't happen", text: "Freshers hesitate, or don't know whom to approach. Seniors don't have the time." },
        { heading: "Where it is now", text: "An idea I identified myself and am now exploring. This case study grows as the work does." }
      ],
      images: []
    }
  ],

  /* ---------- About me ---------- */
  photo: "",                              // e.g. "img/nandita.jpg"
  skills: ["Strategy", "UX design", "Business design", "Social impact", "Research", "UI design"],   // up to 8 fit around the photo
  tools: ["Figma", "Illustrator", "Photoshop", "InDesign"],
  aboutLine: "",   // shown right under "About me."
  // your story, shown in About under the line above
  story: "I design for the world I want to live in: one where people's needs are noticed and met, not worked around. Every project is a small piece of it. Making complex tools clear for the people who use them every day. Helping first-time volunteers walk into a classroom ready to teach. Helping freshers learn from the people around them. Outside work, I've been volunteering since 2021, because change happens in small, everyday places too.",
  quote: "Every project is a small piece of the world I want to live in.",   // the big line in About
  workIntro: "Three pieces of the world I want to live in.",   // shown under "My work"
  mixLine: "I mix<br>strategy + design",

  /* ---------- Experience (newest first) ---------- */
  experience: [
    { dates: "Aug '25 — Now", place: "LTM (formerly LTIMindtree)", role: "UX designer · Full-time", text: "" },
    { dates: "Jan '25 — May '25", place: "Aubergine", role: "UI/UX designer · Internship", text: "" },
    { dates: "Apr '24 — Jun '24", place: "All Well", role: "Internship", text: "" },
    { dates: "Jun '23 — Jul '23", place: "Aline Partner", role: "Internship", text: "" },
    { dates: "May '22 — Jul '22", place: "Monster.com (now foundit)", role: "Internship", text: "" },
    { dates: "Dec '21 — Now", place: "Make a Difference", role: "Volunteer", text: "" },
    { dates: "Jun '21 — Now", place: "Creative Dignity", role: "Volunteer", text: "" }
    // Education: add a block like this one
    // { dates: "Education", place: "Your degree", role: "Your school", text: "" }
  ],
  resume: "",                             // link to your résumé PDF

  /* ---------- Kind words (the section stays hidden while this is empty) ---------- */
  testimonials: [
    // { quote: "A line about how you think.", name: "Their name", role: "Their role, company" }
  ],

  /* ---------- Dot, the little bot ----------
     Dot reacts to each part of the page. "react" is the short line in the
     speech bubble; "more" is what visitors see when they tap Dot (Know more). */
  dot: {
    name: "Dot",
    hero:       { react: "Hiya! I'm Dot ✦", more: "Welcome to Nandita's corner of the city! She's a strategic designer in Bengaluru who figures out the real problem before drawing a single screen. Scroll down, I'll tag along." },
    work:       { react: "Ooh, the good stuff!", more: "Three projects, zero filler: a design system that made developers about 4x faster, an AI lesson planner for volunteer teachers, and a fresh idea she's cooking right now. Pick one, I'll wait!" },
    hello:      { react: "That's her! 👋", more: "Half strategist, half designer, fully curious. Research, service design and UX, with a soft spot for work that makes life better for people." },
    experience: { react: "She's been busy!", more: "Full-time UX designer at LTM since 2025, after internships at Aubergine, All Well, Aline Partner and Monster.com. And on weekends? Volunteering with Make a Difference and Creative Dignity." },
    words:      { react: "Aww, blushing", more: "What people who've worked with her say. (I didn't write these, honest.)" },
    contact:    { react: "Go on, say hi!", more: "Don't be shy, she doesn't bite. I might, a little. Email is the quickest way to reach her." }
  },

  /* ---------- Contact ---------- */
  contactTitle: "Got a messy problem?",
  links: [
    { label: "LinkedIn", url: "" },
    { label: "Read.cv", url: "" },
    { label: "Résumé", url: "" }
  ]
};
