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
  heroTitle: "Designing for a world <br>where <i>people's needs</i> are seen",
  // one line under the name: your story in the first 10 seconds (draft 29 Dec, awaiting Nandita's pick)
  heroLine: "",   // removed 29 Dec (Nandita)

  /* ---------- Featured work ----------
     Each project:
       title, industry (shown on the card), summary (one or two lines on the card), tags, year,
       change  = one line on what it changes for people,
       color   = card background,
       art     = "system", "cards" or "matrix" (built-in drawings),
                 or an image path like "img/lesson-planner.jpg",
       outcome = one line, shown in the case study,
       sections = the case study itself: a list of { heading, text },
       images  = optional pictures in the case study: { src, alt }   */
  projects: [
    {
      title: "An AI lesson planner for first-time volunteer teachers",
      facts: ["It knows the Class 6 textbook: it can point to the chapter and page!", "For life skills, it first asks what you've noticed about the kids.", "It never asks how experienced you are. It assumes you're teaching for the first time.", "Every lesson starts with exactly a 10-minute warm-up.", "It never numbers its questions, so it reads like a chat.", "When the plan's done, you get a file to send your coordinator."],   // Dot shares these as fun facts on the case page (things NOT already in the case study)
      // The case study page for this project (its own design). Edit the words here.
      page: {
        layout: "planner",
        impact: {
          big: { from: "30 min", to: "5 min", l: "to plan a lesson, about 6× faster" },   // older layout, kept for reference
          cards: [
            { big: "6X", t: "Faster Lesson Planning", d: "It takes 5 minutes to plan a lesson instead of 30" },
            { big: "2X", t: "more confidence", d: "The plan gives the volunteers more confidence to conduct class in a structured manner." }
          ],
          note: "Measured with volunteers planning real lessons on their phones, Dec 2026"
        },
        product: {
          headline: "First-time volunteers walk into class with a lesson they planned themselves.",
          features: [
            { n: "1", l: "question at a time, so it works on a phone" },
            { n: "45 min", l: "every plan fits the real class time, to the minute" },
            { n: "₹0", l: "to run each activity: chalk, paper, stones and the children themselves" }
          ],
          hint: "Try it like a volunteer"
        },
        problem: {
          statement: "First-time volunteers walked into class unprepared and overwhelmed.",
          points: ["Most had never taught before", "A blank page and a busy week", "Low-resource classrooms: a board, chalk, little else"],
          hmw: "How might we help a first-time volunteer plan a good lesson on their own, on their phone?",
          // STAND-IN (30 Dec): free Unsplash photo, Bengaluru classroom. Swap for Nandita's own volunteer photo.
          photo: { src: "img/volunteers-standin.jpg", alt: "A student writing in Kannada on a worn chalkboard in a Bengaluru classroom", credit: "Photo: Nikhita S, Unsplash" }
        },
        process: [
          { t: "Listened", d: "Talked to volunteers about how they plan" },
          { t: "Set the rules", d: "What a good plan needs, written down" },
          { t: "Built it", d: "A conversational assistant in Claude" },
          { t: "Tested", d: "Real lessons, on volunteers' phones" },
          { t: "Changed it", d: "Short chat, detailed plan" }
        ],
        research: {
          title: "What volunteers told me",
          findings: [
            { q: "Didn't know where to start", d: "They didn't know how to structure a class around what they wanted to teach." },
            { q: "Plan on the go", d: "Between work and class, on a phone." }
          ]
        },
        featured: {
          eyebrow: "The biggest decision",
          title: "A Claude skill, not an app",
          compare: [
            { k: "Time to test", app: "Months", plugin: "Days" },
            { k: "My time went into", app: "Screens, logins, hosting", plugin: "The conversation" },
            { k: "Fixing it", app: "A new release", plugin: "Edit the rules" },
            { k: "For volunteers", app: "One more app to learn", plugin: "A chat they already know" }
          ],
          why: "Most of the design work went into the conversation."
        },
        decisions: [
          { t: "Helps them plan, never plans for them", d: "On an AI's plan, volunteers stop learning and can't adapt when a lesson isn't working." },
          { t: "Their idea comes first", d: "AI doesn't know their kids. Volunteers do, and they know what to teach." },
          { t: "One question at a time", d: "So volunteers don't get overwhelmed by a lot of questions at once." },
          { t: "Only what the classroom has", d: "NGO classrooms have little money or supplies, so plans cost almost nothing." },
          { t: "No children's names, ever", d: "So the planner stays secure and children's data stays safe." },
          { t: "Minutes add up to the real class", d: "If the timing is off, you can't structure the class or finish in time." }
        ],
        feedback: {
          title: "What volunteers said, and what changed",
          items: [
            { said: "\"Too long, and not detailed enough.\"", changed: "Chat cut to 8-9 short but precise questions. The plan got much deeper: what to say, and every question with its answer." },
            { label: "They asked for", said: "A plan with more structure", changed: "Every plan now follows the same clear sections and ends with a table: each stage, its minutes, and how to check it worked." },
            { label: "They did", said: "Corrected it when it wrote the plan for them", changed: "It now waits for the volunteer's own idea, then builds on it. It helps them plan; it doesn't plan for them." }
          ]
        },
        solution: {
          flow: ["Subject", "Topic", "Grade", "The class", "Time", "Objective", "Their idea", "Plan"],
          plan: [
            { h: "Objective", d: "Children can show a fraction on a paper strip." },
            { h: "I Do · 6 min", d: "Fold a strip into 4. \"1 part is shaded, so we say one-fourth.\"" },
            { h: "We Do · 8 min", d: "Fold halves and eighths together. Every child holds up a strip." },
            { h: "You Do · 12 min", d: "In pairs, show 3/4 and 2/8." },
            { h: "Check · 7 min", d: "4 new fractions. Met if 3 of 4 are right." }
          ]
        }
      },
      industry: "Education · Non-profit",
      summary: "A phone-first AI assistant that helps volunteers for an education NGO plan their own lesson, one question at a time.",
      tags: ["AI product", "Conversation design"],
      year: "2026",
      color: "#3CC4B4",
      art: "protovideo",   // was "img/lesson-planner.jpg"; recording from portfolio v2 (30 Dec)   // real shot of the plugin finishing a plan (was "cards")
      stat: "6×",
      statLabel: "faster lesson planning",
      cardTitle: "Helps volunteers plan a lesson 6× faster",
      cardWhat: "An AI lesson planner for first-time volunteer teachers, who used to walk into class unprepared. It helps them plan their own lesson, one question at a time.",
      lede: "Volunteers walked into class unprepared and overwhelmed. I designed a chat that helps them plan their own lesson, one question at a time.",   // from portfolio v2
      did: "Conversation design",   // from portfolio v2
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
      title: "One design system for an insurer's legacy tools",
      facts: [],   // Dot shares these as fun facts on the case page (things NOT already in the case study). Empty = Dot just says "Scroll down for more!"
      industry: "Insurance",
      summary: "Brought several old mainframe applications into one consistent design for the company's own employees, and built the design system behind it.",
      tags: ["Design systems", "Enterprise UX"],
      year: "",
      color: "#3CC4B4",
      art: "beforeafter",   // was "system"; slider from portfolio v2
      stat: "4×",
      statLabel: "faster to build each screen",
      cardTitle: "Each screen built 4× faster",
      cardWhat: "One design system for an insurer's legacy tools. Every old application looked and behaved differently, so as part of the UX team I created the shared parts that bring them together.",
      lede: "Every old application looked and behaved differently. As part of the UX team, I created the shared parts that brought them together.",   // from portfolio v2
      did: "Design systems",   // from portfolio v2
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
      title: "Helping freshers learn from the people around them",
      facts: [],   // Dot shares these as fun facts on the case page (things NOT already in the case study). Empty = Dot just says "Scroll down for more!"
      industry: "Workplace learning",
      summary: "Currently exploring. Freshers at large companies sit next to experienced people but rarely learn from them. Why, and what would make it easy?",
      tags: ["Strategy", "Research"],
      year: "In progress",
      color: "#3CC4B4",
      art: "stages",   // was "matrix"; stage slider from portfolio v2
      stat: "Now",
      statLabel: "an idea I'm exploring",
      cardTitle: "Exploring how freshers can learn from seniors",
      cardWhat: "A mentoring idea nobody assigned me. Freshers sit next to experienced people at work, yet rarely learn from them.",
      lede: "Nobody assigned me this one. I noticed that freshers sit next to experienced people and rarely learn from them.",   // from portfolio v2
      did: "UI design",   // from portfolio v2
      change: "Freshers learn from the seniors sitting next to them.",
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
  cutout: "img/nandita-cutout.png",        // About card: Nandita cut out on a soft background, tags and tools around her
  skills: ["Strategy", "UX design", "Business design", "Social impact", "Research", "UI design"],   // up to 8 fit around the photo
  tools: ["Figma", "Illustrator", "Photoshop", "InDesign"],
  aboutLine: "",   // shown right under "About me."
  // your story, shown in About under the line above
  story: "",   // (removed 18 Dec: the tagline below says it)
  quote: "I work across companies and NGOs. Companies taught me to design for scale. NGOs taught me to design with almost nothing, pay attention to people and to listen first. I bring both to everything I make.",   // 30 Dec, Nandita picked; old: "I design for the world I want to live in..."   // the big line in About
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
    map:        { react: "Click a pin to explore!", more: "Each pin in the city opens a part of Nandita's story: My work at the domed landmark, About me on the flyover, Experience at the landmark's front door, and Say hi up in the glass offices." },
    hero:       { react: "Hiya! Scroll down to fly in", more: "Welcome to Nandita's corner of the city! She's a strategic designer in Bengaluru who works out the real problem before designing anything. Scroll down, I'll tag along." },
    work:       { react: "Ooh, the good stuff!", more: "Three projects: an AI lesson planner that made lesson planning 6x faster, a design system that made developers about 4x faster, and an idea she's exploring now. Pick one!" },
    hello:      { react: "That's her! 👋", more: "A strategist and a designer. Research, service design and UX, with a soft spot for work that makes life better for people." },
    experience: { react: "She's been busy!", more: "Full-time UX designer at LTM since 2025, after internships at Aubergine, All Well, Aline Partner and Monster.com. She also volunteers with Make a Difference and Creative Dignity." },
    words:      { react: "Aww, blushing", more: "What people who've worked with her say." },
    casestudy:  { react: "Ooh, the full story! Scroll down", more: "This is the whole story behind the project: the problem, what she did, the hard calls and what changed. When you're done, the next case study is waiting at the bottom." },
    contact:    { react: "Go on, say hi!", more: "Email is the quickest way to reach her. She replies!" }
  },

  /* ---------- Contact ---------- */
  contactTitle: "Got a messy problem?",
  links: [
    { label: "LinkedIn", url: "" },
    { label: "Read.cv", url: "" },
    { label: "Résumé", url: "" }
  ]
};
