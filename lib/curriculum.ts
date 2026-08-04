/**
 * The 10-week curriculum. Used by the curriculum page and the home page preview.
 * Topics are the syllabus items; `summary` is the short plain-language framing
 * shown when a week is expanded.
 */

export type Phase =
  | "Foundations"
  | "Programming"
  | "Building with AI"
  | "Developer practices"
  | "Hackathon";

export type Week = {
  week: number;
  title: string;
  phase: Phase;
  summary: string;
  topics: string[];
};

export const phases: { name: Phase; weeks: string; blurb: string }[] = [
  {
    name: "Foundations",
    weeks: "Weeks 1–2",
    blurb:
      "What AI actually is, how to use it responsibly, and the logic behind every program.",
  },
  {
    name: "Programming",
    weeks: "Weeks 3–4",
    blurb:
      "From blocks to real code — Python, then the languages that run the web.",
  },
  {
    name: "Building with AI",
    weeks: "Weeks 5–7",
    blurb:
      "Train models, work with a camera, and wrap it all in an app someone else can use.",
  },
  {
    name: "Developer practices",
    weeks: "Week 8",
    blurb:
      "The habits that make a project shareable: version control, documentation, and safety.",
  },
  {
    name: "Hackathon",
    weeks: "Weeks 9–10",
    blurb:
      "Teams form, plan, prototype, test, and present a finished project.",
  },
];

export const curriculum: Week[] = [
  {
    week: 1,
    title: "AI, Coding, and Responsible Technology",
    phase: "Foundations",
    summary:
      "We start with the big ideas: what artificial intelligence is, how a machine learns from examples, and why privacy and responsible use matter before anyone writes a line of code.",
    topics: ["AI fundamentals", "Machine learning concepts", "Responsible AI and privacy"],
  },
  {
    week: 2,
    title: "Coding Foundations with Scratch",
    phase: "Foundations",
    summary:
      "Scratch makes programming logic visible. Students build working projects with blocks so the core ideas are familiar long before syntax enters the picture.",
    topics: ["Programming logic", "Events", "Loops", "Variables", "Conditions"],
  },
  {
    week: 3,
    title: "Python Programming",
    phase: "Programming",
    summary:
      "The same ideas, now written out in text. Students learn Python step by step and finish the week with small applications of their own.",
    topics: ["Variables", "Functions", "Loops", "Building small applications"],
  },
  {
    week: 4,
    title: "Web Development",
    phase: "Programming",
    summary:
      "How a web page is put together — structure, style, and behavior — plus p5.js for drawing and animating directly in the browser.",
    topics: ["HTML", "CSS", "JavaScript", "p5.js"],
  },
  {
    week: 5,
    title: "Training AI Models",
    phase: "Building with AI",
    summary:
      "Students train their own models with Teachable Machine and see first-hand how the examples you give a model shape what it learns — and what it gets wrong.",
    topics: ["Machine learning concepts", "Teachable Machine projects"],
  },
  {
    week: 6,
    title: "Computer Vision with MediaPipe",
    phase: "Building with AI",
    summary:
      "The camera becomes an input. Using hand tracking and pose detection, students build applications that respond to movement in real time.",
    topics: ["Hand tracking", "Pose detection", "Interactive AI applications"],
  },
  {
    week: 7,
    title: "AI Application Development",
    phase: "Building with AI",
    summary:
      "Turning a model into something other people can actually use: interfaces built with Gradio and Streamlit, and data moving between programs through APIs and JSON.",
    topics: ["Gradio", "Streamlit", "APIs", "JSON"],
  },
  {
    week: 8,
    title: "Software Development Practices",
    phase: "Developer practices",
    summary:
      "How developers work together on real code: tracking changes, sharing a project, writing a README others can follow, and keeping keys and passwords out of public repositories.",
    topics: [
      "Git concepts",
      "GitHub concepts",
      "README documentation",
      "Coding conventions",
      "Secret safety",
    ],
  },
  {
    week: 9,
    title: "Hackathon Preparation",
    phase: "Hackathon",
    summary:
      "Teams come together, choose an idea they can genuinely finish, break it into pieces, and get a first prototype running.",
    topics: ["Team formation", "Project planning", "Prototype development"],
  },
  {
    week: 10,
    title: "Final Hackathon Showcase",
    phase: "Hackathon",
    summary:
      "The last stretch: teams test their work, rehearse, and present their finished projects — explaining what they built, how it works, and what they would do next.",
    topics: ["Testing", "Presentations", "Project demonstrations"],
  },
];
