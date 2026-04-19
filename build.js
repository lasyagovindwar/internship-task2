// build.js — Renders Nunjucks templates → dist/
// Also copies assets into dist/assets/ for self-contained output
// Run with: node build.js

const nunjucks = require("nunjucks");
const fs = require("fs-extra");
const path = require("path");

const env = nunjucks.configure(path.join(__dirname, "src/templates"), {
  autoescape: true,
  trimBlocks: true,
  lstripBlocks: true,
});

const data = {
  site: { title: "Internship Task Document", year: new Date().getFullYear() },
  hero: {
    badge: "📋 Official Task Document",
    title: "Internship Task",
    subtitle: "Frontend Development Program",
    description: "A comprehensive task document outlining the requirements, deliverables, and evaluation criteria for the internship program.",
  },
  overview: {
    icon: "🎯",
    title: "Task Overview",
    content: "This internship task requires you to build a fully functional, visually polished web page using modern frontend technologies. The deliverable must demonstrate your ability to structure HTML semantically, style with CSS (or a preprocessor), add interactivity with JavaScript, and deploy a live version of your work.",
  },
  techStack: {
    icon: "🛠️",
    title: "Technology Stack",
    items: [
      { icon: "🌐", name: "HTML5", description: "Semantic markup and document structure" },
      { icon: "🎨", name: "CSS3 / SCSS", description: "Styling, animations, responsive layout" },
      { icon: "⚡", name: "JavaScript (ES6+)", description: "DOM manipulation and interactivity" },
      { icon: "📦", name: "Git & GitHub", description: "Version control and repository hosting" },
      { icon: "🚀", name: "Deployment", description: "GitHub Pages, Netlify, or Vercel" },
    ],
  },
  requirements: {
    icon: "📌",
    title: "Requirements",
    sections: [
      {
        subtitle: "Structure & Markup",
        items: [
          "Use semantic HTML5 elements (header, nav, main, section, footer)",
          "Include proper meta tags and a descriptive <title>",
          "Ensure all images have meaningful alt attributes",
          "Validate HTML using the W3C Validator",
        ],
      },
      {
        subtitle: "Styling & Responsiveness",
        items: [
          "Fully responsive design (mobile → tablet → desktop)",
          "Use CSS Flexbox or Grid for layout",
          "Include at least one CSS animation or transition",
          "No inline styles — all CSS must be in external files",
        ],
      },
      {
        subtitle: "Interactivity",
        items: [
          "Minimum one JavaScript-powered feature (modal, accordion, slider, etc.)",
          "Smooth scroll behaviour on anchor links",
          "Form validation (if a form is present)",
          "No jQuery — vanilla JS only",
        ],
      },
      {
        subtitle: "Version Control",
        items: [
          "Initialise a Git repository from the start",
          "Commit frequently with meaningful commit messages",
          "Push the final code to a public GitHub repository",
          "Include a detailed README.md in the repository",
        ],
      },
    ],
  },
  deliverables: {
    icon: "📂",
    title: "Expected Deliverables",
    items: [
      { icon: "🌐", label: "Live URL", description: "A deployed, publicly accessible link" },
      { icon: "💻", label: "GitHub Repo", description: "Source code with full commit history" },
      { icon: "📄", label: "README.md", description: "Setup instructions, tech choices, and screenshots" },
      { icon: "🖼️", label: "Screenshots", description: "Desktop and mobile views of the final output" },
    ],
  },
  evaluation: {
    icon: "📊",
    title: "Evaluation Criteria",
    criteria: [
      { label: "Code Quality", weight: 25, color: "#6366f1", description: "Clean, readable, well-commented code" },
      { label: "Design & UI", weight: 25, color: "#8b5cf6", description: "Visual appeal and consistent styling" },
      { label: "Responsiveness", weight: 20, color: "#06b6d4", description: "Correct behaviour across all screen sizes" },
      { label: "Functionality", weight: 20, color: "#10b981", description: "All interactive features working correctly" },
      { label: "Git Discipline", weight: 10, color: "#f59e0b", description: "Meaningful commits and repo hygiene" },
    ],
  },
  timeline: {
    icon: "📅",
    title: "Timeline & Submission",
    steps: [
      { day: "Day 1", label: "Setup", detail: "Initialise repo, plan layout, scaffold HTML" },
      { day: "Day 2–3", label: "Build", detail: "Develop structure, apply styling, add JS" },
      { day: "Day 4", label: "Polish", detail: "Responsive fixes, animations, accessibility" },
      { day: "Day 5", label: "Deploy", detail: "Push to GitHub, deploy live, submit links" },
    ],
  },
  links: {
    icon: "🔗",
    title: "Useful Links",
    items: [
      { label: "MDN Web Docs", url: "https://developer.mozilla.org" },
      { label: "CSS-Tricks", url: "https://css-tricks.com" },
      { label: "GitHub Pages Docs", url: "https://docs.github.com/en/pages" },
      { label: "Netlify", url: "https://netlify.com" },
      { label: "W3C Validator", url: "https://validator.w3.org" },
      { label: "Can I Use", url: "https://caniuse.com" },
    ],
  },
  footer: {
    note: "🚀 Built with Nunjucks + Vite  •  Internship Task 2",
    contact: "Reach out to your mentor for any clarifications.",
  },
};

async function build() {
  await fs.ensureDir(path.join(__dirname, "dist/assets/css"));
  await fs.ensureDir(path.join(__dirname, "dist/assets/js"));

  // Render Nunjucks
  const html = nunjucks.render("index.njk", data);

  // Fix asset paths: ../src/assets/ → assets/
  const fixedHtml = html.replace(/\.\.\/src\/assets\//g, "assets/");

  await fs.writeFile(path.join(__dirname, "dist/index.html"), fixedHtml, "utf8");
  console.log("✅  Nunjucks → dist/index.html");

  await fs.copy(
    path.join(__dirname, "src/assets/css/main.css"),
    path.join(__dirname, "dist/assets/css/main.css")
  );
  console.log("✅  Copied → dist/assets/css/main.css");

  await fs.copy(
    path.join(__dirname, "src/assets/js/main.js"),
    path.join(__dirname, "dist/assets/js/main.js")
  );
  console.log("✅  Copied → dist/assets/js/main.js");

  console.log("\n🎉  Build complete! Open dist/index.html in a browser.");
}

build().catch((err) => {
  console.error("❌  Build failed:", err);
  process.exit(1);
});
