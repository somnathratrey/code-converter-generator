// Generates AI-Code-Wizard-Presentation.pptx
// Run: NODE_PATH=/tmp/pptgen/node_modules node docs/generate-ppt.js
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.defineLayout({ name: "WIDE", width: 13.33, height: 7.5 });
pptx.layout = "WIDE";

// ---------- Theme ----------
const C = {
  navy: "0F2540",      // primary dark
  blue: "2563EB",      // primary accent
  cyan: "0891B2",      // secondary accent
  amber: "D97706",     // highlight
  light: "F4F7FB",     // off-white bg
  gray: "64748B",      // muted text
  white: "FFFFFF",
  line: "CBD5E1",
};
const FONT = "Calibri";

function slideBase(title, subtitle) {
  const s = pptx.addSlide();
  s.background = { color: C.light };
  s.addShape("rect", { x: 0, y: 0, w: 13.33, h: 0.12, fill: { color: C.blue } });
  if (title) {
    s.addText(title, { x: 0.5, y: 0.28, w: 12.3, h: 0.7, fontFace: FONT, fontSize: 30, bold: true, color: C.navy });
  }
  if (subtitle) {
    s.addText(subtitle, { x: 0.5, y: 0.95, w: 12.3, h: 0.4, fontFace: FONT, fontSize: 14, color: C.gray });
  }
  return s;
}

function box(s, x, y, w, h, text, opts = {}) {
  s.addShape("roundRect", {
    x, y, w, h, rectRadius: 0.06,
    fill: { color: opts.fill || C.white },
    line: { color: opts.line || C.blue, width: opts.lineW || 1.25 },
    shadow: { type: "outer", blur: 4, offset: 1, angle: 90, color: "94A3B8", opacity: 0.3 },
  });
  if (text) {
    s.addText(text, {
      x, y, w, h, align: "center", valign: "middle",
      fontFace: FONT, fontSize: opts.fontSize || 12, bold: opts.bold !== false,
      color: opts.color || C.navy,
    });
  }
}

function arrow(s, x1, y1, x2, y2, opts = {}) {
  s.addShape("line", {
    x: x1, y: y1, w: x2 - x1, h: y2 - y1,
    line: { color: opts.color || C.gray, width: opts.width || 2, endArrowType: "triangle", dashType: opts.dash || "solid" },
  });
}

function label(s, x, y, w, text, opts = {}) {
  s.addText(text, {
    x, y, w, h: 0.3, align: opts.align || "center",
    fontFace: FONT, fontSize: opts.fontSize || 10, italic: true, color: opts.color || C.gray,
  });
}

// ================= SLIDE 1: Title =================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };
  s.addShape("rect", { x: 0, y: 5.9, w: 13.33, h: 0.06, fill: { color: C.blue } });
  s.addText("AI Code Wizard", {
    x: 0.8, y: 2.2, w: 11.7, h: 1.2, fontFace: FONT, fontSize: 54, bold: true, color: C.white,
  });
  s.addText("AI-Powered Code Generator, Converter & Debugger", {
    x: 0.8, y: 3.4, w: 11.7, h: 0.6, fontFace: FONT, fontSize: 24, color: "93C5FD",
  });
  s.addText("A Full-Stack Application powered by Google Gemini AI", {
    x: 0.8, y: 4.1, w: 11.7, h: 0.5, fontFace: FONT, fontSize: 16, color: "CBD5E1",
  });
  s.addText("Project Presentation", { x: 0.8, y: 6.2, w: 6, h: 0.4, fontFace: FONT, fontSize: 14, color: C.gray, align: "left" });
}

// ================= SLIDE 2: Problem Statement =================
{
  const s = slideBase("Problem Statement", "Why does this project exist?");
  const problems = [
    ["Manual coding is slow", "Writing boilerplate and utility code from scratch wastes developer time."],
    ["Language barriers", "Migrating code between Python, JavaScript, Java, C++ etc. requires expertise in both languages."],
    ["Debugging is tedious", "Finding syntax and logical errors manually is error-prone and time-consuming."],
    ["Scattered tools", "Developers juggle multiple separate tools for generation, conversion and debugging."],
  ];
  problems.forEach((p, i) => {
    const x = 0.7 + (i % 2) * 6.2, y = 1.8 + Math.floor(i / 2) * 2.5;
    box(s, x, y, 5.7, 2.1, "", { line: C.line });
    s.addText(p[0], { x: x + 0.3, y: y + 0.25, w: 5.1, h: 0.5, fontFace: FONT, fontSize: 18, bold: true, color: C.blue });
    s.addText(p[1], { x: x + 0.3, y: y + 0.85, w: 5.1, h: 1.1, fontFace: FONT, fontSize: 14, color: C.navy });
  });
}

// ================= SLIDE 3: Solution & Key Features =================
{
  const s = slideBase("Our Solution — Key Features", "One unified AI assistant for the complete coding workflow");
  const feats = [
    ["Code Generator", "Describe what you want in plain English; get working code in Python, JavaScript, Java, C++ and more."],
    ["Code Converter", "Paste code in one language and instantly convert it to another while preserving logic."],
    ["Code Debugger", "Paste buggy code; AI lists every syntax/logic issue found and returns the corrected code."],
    ["History Log", "Every generation, conversion and debug session is stored per-user and can be revisited."],
    ["Secure Accounts", "JWT-based register/login; each user only ever sees their own data."],
    ["Feedback System", "Users rate results 1-5 stars with comments to improve the product."],
  ];
  feats.forEach((f, i) => {
    const x = 0.6 + (i % 3) * 4.2, y = 1.8 + Math.floor(i / 3) * 2.6;
    box(s, x, y, 3.9, 2.2, "", { line: C.line });
    s.addShape("rect", { x, y, w: 0.09, h: 2.2, fill: { color: i % 2 ? C.cyan : C.blue } });
    s.addText(f[0], { x: x + 0.3, y: y + 0.2, w: 3.4, h: 0.5, fontFace: FONT, fontSize: 16, bold: true, color: C.navy });
    s.addText(f[1], { x: x + 0.3, y: y + 0.75, w: 3.4, h: 1.3, fontFace: FONT, fontSize: 12, color: C.gray });
  });
}

// ================= SLIDE 4: Tech Stack =================
{
  const s = slideBase("Technology Stack", "Modern full-stack JavaScript architecture");
  const cols = [
    ["Frontend", C.blue, ["React 18 (SPA)", "Vite (dev server & bundler)", "Axios (HTTP client)", "Lucide React (icons)", "Custom CSS design system"]],
    ["Backend", C.cyan, ["Node.js + Express", "JWT (jsonwebtoken)", "bcryptjs (password hashing)", "Mongoose (ODM)", "CORS middleware"]],
    ["Database", C.amber, ["MongoDB Atlas (primary)", "Automatic JSON-file fallback", "(data/local_db.json)", "Collections: users,", "history, feedback"]],
    ["AI Layer", C.navy, ["Google Gemini API", "(primary AI engine)", "OpenAI (optional)", "Mock/template mode", "(automatic fallback)"]],
  ];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 3.2;
    s.addShape("roundRect", { x, y: 1.8, w: 2.95, h: 0.65, rectRadius: 0.06, fill: { color: c[1] } });
    s.addText(c[0], { x, y: 1.8, w: 2.95, h: 0.65, align: "center", valign: "middle", fontFace: FONT, fontSize: 17, bold: true, color: C.white });
    box(s, x, 2.6, 2.95, 3.6, "", { line: C.line });
    s.addText(c[2].map(t => ({ text: t, options: { bullet: !t.startsWith("("), breakLine: true } })), {
      x: x + 0.25, y: 2.85, w: 2.6, h: 3.2, fontFace: FONT, fontSize: 13, color: C.navy, valign: "top",
    });
  });
}

// ================= SLIDE 5: System Architecture =================
{
  const s = slideBase("System Architecture", "Three-tier architecture with automatic fallbacks at every layer");
  box(s, 0.7, 2.0, 3.4, 3.6, "", { line: C.blue, lineW: 1.5 });
  s.addText("CLIENT TIER", { x: 0.7, y: 2.1, w: 3.4, h: 0.4, align: "center", fontFace: FONT, fontSize: 13, bold: true, color: C.blue });
  box(s, 1.0, 2.7, 2.8, 0.75, "React SPA (Vite)", { fontSize: 13 });
  box(s, 1.0, 3.7, 2.8, 0.75, "Axios + JWT header", { fontSize: 13 });
  box(s, 1.0, 4.7, 2.8, 0.7, "Components: Auth,\nGenerator, Converter,\nDebugger, History", { fontSize: 9, bold: false });

  box(s, 5.0, 2.0, 3.4, 3.6, "", { line: C.cyan, lineW: 1.5 });
  s.addText("SERVER TIER", { x: 5.0, y: 2.1, w: 3.4, h: 0.4, align: "center", fontFace: FONT, fontSize: 13, bold: true, color: C.cyan });
  box(s, 5.3, 2.7, 2.8, 0.75, "Express REST API", { fontSize: 13 });
  box(s, 5.3, 3.7, 2.8, 0.75, "Auth Middleware\n(JWT verify)", { fontSize: 11 });
  box(s, 5.3, 4.7, 2.8, 0.7, "Routes: /api/auth\n/api/code", { fontSize: 10, bold: false });

  box(s, 9.3, 1.6, 3.4, 2.1, "", { line: C.amber, lineW: 1.5 });
  s.addText("AI LAYER", { x: 9.3, y: 1.68, w: 3.4, h: 0.35, align: "center", fontFace: FONT, fontSize: 12, bold: true, color: C.amber });
  box(s, 9.6, 2.1, 2.8, 0.6, "Google Gemini API", { fontSize: 12 });
  box(s, 9.6, 2.9, 2.8, 0.6, "Mock AI (fallback)", { fontSize: 11, bold: false, line: C.line });

  box(s, 9.3, 4.1, 3.4, 2.1, "", { line: C.navy, lineW: 1.5 });
  s.addText("DATA LAYER", { x: 9.3, y: 4.18, w: 3.4, h: 0.35, align: "center", fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  box(s, 9.6, 4.6, 2.8, 0.6, "MongoDB Atlas", { fontSize: 12 });
  box(s, 9.6, 5.4, 2.8, 0.6, "JSON DB (fallback)", { fontSize: 11, bold: false, line: C.line });

  arrow(s, 4.1, 3.8, 5.0, 3.8);
  label(s, 3.85, 3.4, 1.4, "HTTP/JSON");
  arrow(s, 8.4, 3.0, 9.3, 2.6);
  label(s, 8.2, 2.45, 1.3, "AI calls");
  arrow(s, 8.4, 4.6, 9.3, 5.0);
  label(s, 8.25, 4.9, 1.3, "Queries");
  s.addText("If Gemini or MongoDB is unavailable, the system automatically degrades to Mock AI / JSON file storage — the app never goes down.", {
    x: 0.7, y: 6.4, w: 12, h: 0.5, fontFace: FONT, fontSize: 13, italic: true, color: C.gray, align: "center",
  });
}

// ================= SLIDE 6: Flow Diagram =================
{
  const s = slideBase("Flow Diagram — Request Lifecycle", "How a user request travels through the system");
  const Y = 2.0, H = 0.85, W = 2.0;
  box(s, 0.5, Y, 1.7, H, "User", { fill: C.navy, color: C.white, line: C.navy });
  arrow(s, 2.2, Y + H / 2, 2.75, Y + H / 2);
  box(s, 2.75, Y, W, H, "Login /\nRegister", { line: C.blue });
  arrow(s, 4.75, Y + H / 2, 5.3, Y + H / 2);
  box(s, 5.3, Y, W, H, "JWT Token\nIssued", { line: C.blue });
  arrow(s, 7.3, Y + H / 2, 7.85, Y + H / 2);
  box(s, 7.85, Y, W, H, "Dashboard\n(select tool)", { line: C.blue });
  arrow(s, 9.85, Y + H / 2, 10.4, Y + H / 2);
  box(s, 10.4, Y, 2.3, H, "Generate / Convert\n/ Debug input", { line: C.blue, fontSize: 11 });
  arrow(s, 11.55, Y + H, 11.55, Y + H + 0.55);
  const Y2 = Y + H + 0.55;
  box(s, 10.4, Y2, 2.3, H, "POST /api/code/*\n(Axios + JWT)", { line: C.cyan, fontSize: 11 });
  arrow(s, 10.4, Y2 + H / 2, 9.85, Y2 + H / 2);
  box(s, 7.85, Y2, W, H, "Auth Middleware\nverifies JWT", { line: C.cyan, fontSize: 11 });
  arrow(s, 7.85, Y2 + H / 2, 7.3, Y2 + H / 2);
  box(s, 5.3, Y2, W, H, "Route handler\nbuilds prompt", { line: C.cyan, fontSize: 11 });
  arrow(s, 5.3, Y2 + H / 2, 4.75, Y2 + H / 2);
  box(s, 2.75, Y2, W, H, "LLM Service\ncalls Gemini", { line: C.amber, fontSize: 11 });
  arrow(s, 2.75, Y2 + H / 2, 2.2, Y2 + H / 2);
  box(s, 0.5, Y2, 1.7, H, "Gemini AI\nresponds", { fill: C.amber, color: C.white, line: C.amber, fontSize: 11 });
  arrow(s, 1.35, Y2 + H, 1.35, Y2 + H + 0.55);
  const Y3 = Y2 + H + 0.55;
  box(s, 0.5, Y3, 1.7, H, "Result\nreturned", { line: C.navy, fontSize: 11 });
  arrow(s, 2.2, Y3 + H / 2, 2.75, Y3 + H / 2);
  box(s, 2.75, Y3, W, H, "Saved to\nHistory (DB)", { line: C.navy, fontSize: 11 });
  arrow(s, 4.75, Y3 + H / 2, 5.3, Y3 + H / 2);
  box(s, 5.3, Y3, W, H, "JSON response\nto frontend", { line: C.navy, fontSize: 11 });
  arrow(s, 7.3, Y3 + H / 2, 7.85, Y3 + H / 2);
  box(s, 7.85, Y3, W, H, "Code shown with\ncopy / download", { line: C.navy, fontSize: 11 });
  arrow(s, 9.85, Y3 + H / 2, 10.4, Y3 + H / 2);
  box(s, 10.4, Y3, 2.3, H, "User rates result\n(Feedback)", { line: C.navy, fontSize: 11 });
  s.addText("Fallback paths: Gemini unavailable → Mock AI templates  |  MongoDB unavailable → local JSON database. The flow never breaks.", {
    x: 0.6, y: Y3 + H + 0.35, w: 12.1, h: 0.45, fontFace: FONT, fontSize: 12, italic: true, color: C.gray, align: "center",
  });
}

// ================= SLIDE 7: Flow Diagram Example =================
{
  const s = slideBase("Flow Diagram — Worked Example", 'Example: user asks "Write a function that reverses a string" in Python');
  const steps = [
    ["1. Input", 'User types "Write a function that reverses a string", selects Python, clicks Generate.'],
    ["2. Request", 'Frontend sends POST /api/code/generate with body { prompt, language: "Python" } and header Authorization: Bearer <JWT>.'],
    ["3. Auth check", "Auth middleware decodes the JWT, finds userId, and lets the request through (401 if invalid)."],
    ["4. AI call", 'LLM Service wraps the prompt ("You are an expert Python developer...") and calls the Gemini API.'],
    ["5. Response", "Gemini returns: def reverse_string(s):  return s[::-1]  — with a docstring and example usage."],
    ["6. Persist", 'A HistoryLog record { userId, action: "generate", language: "Python", input, output } is saved to the database.'],
    ["7. Display", "The frontend renders the code with syntax styling and Copy / Download (.py) buttons. User rates it 5 stars."],
  ];
  steps.forEach((st, i) => {
    const y = 1.7 + i * 0.72;
    s.addShape("roundRect", { x: 0.7, y, w: 1.6, h: 0.58, rectRadius: 0.05, fill: { color: i === 4 ? C.amber : C.blue } });
    s.addText(st[0], { x: 0.7, y, w: 1.6, h: 0.58, align: "center", valign: "middle", fontFace: FONT, fontSize: 12, bold: true, color: C.white });
    s.addText(st[1], { x: 2.55, y, w: 10.2, h: 0.58, valign: "middle", fontFace: FONT, fontSize: 12.5, color: C.navy });
    if (i < steps.length - 1) arrow(s, 1.5, y + 0.58, 1.5, y + 0.72, { width: 1.5 });
  });
}

// ================= SLIDE 8: Class Diagram =================
{
  const s = slideBase("Class Diagram", "Core entities and services (UML notation)");
  function umlClass(x, y, w, name, attrs, methods, headColor) {
    const attrH = 0.24 * attrs.length + 0.15;
    const methH = methods.length ? 0.24 * methods.length + 0.15 : 0;
    const headH = 0.42;
    s.addShape("rect", { x, y, w, h: headH, fill: { color: headColor }, line: { color: C.navy, width: 1 } });
    s.addText(name, { x, y, w, h: headH, align: "center", valign: "middle", fontFace: FONT, fontSize: 13, bold: true, color: C.white });
    s.addShape("rect", { x, y: y + headH, w, h: attrH, fill: { color: C.white }, line: { color: C.navy, width: 1 } });
    s.addText(attrs.map(a => ({ text: a, options: { breakLine: true } })), { x: x + 0.12, y: y + headH + 0.05, w: w - 0.2, h: attrH - 0.1, fontFace: FONT, fontSize: 10, color: C.navy, valign: "top" });
    if (methods.length) {
      s.addShape("rect", { x, y: y + headH + attrH, w, h: methH, fill: { color: "EFF6FF" }, line: { color: C.navy, width: 1 } });
      s.addText(methods.map(m => ({ text: m, options: { breakLine: true } })), { x: x + 0.12, y: y + headH + attrH + 0.05, w: w - 0.2, h: methH - 0.1, fontFace: FONT, fontSize: 10, color: C.navy, valign: "top" });
    }
  }

  umlClass(0.6, 1.9, 3.0, "User", ["- _id : ObjectId", "- name : String", "- email : String {unique}", "- password : String (hashed)", "- createdAt : Date"], ["+ register()", "+ login() : JWT", "+ comparePassword() : bool"], C.blue);

  umlClass(4.6, 1.6, 3.2, "HistoryLog", ["- _id : ObjectId", "- userId : ObjectId (FK)", "- action : enum(generate,", "   convert, debug)", "- language : String", "- inputText : String", "- outputText : String", "- createdAt : Date"], ["+ save()", "+ findByUser(userId)"], C.cyan);

  umlClass(4.6, 5.0, 3.2, "Feedback", ["- _id : ObjectId", "- userId : ObjectId (FK)", "- rating : Number (1-5)", "- comments : String"], [], C.cyan);

  umlClass(9.0, 1.7, 3.5, "LLMService", ["- geminiClient", "- provider : String"], ["+ generateCode(prompt, lang)", "+ convertCode(code, from, to)", "+ debugCode(code, lang)", "- callGemini(prompt)", "- mockFallback(prompt)"], C.amber);

  umlClass(9.0, 4.9, 3.5, "AuthMiddleware", ["- JWT_SECRET : String"], ["+ protect(req, res, next)", "+ verifyToken(token) : userId"], C.navy);

  arrow(s, 3.6, 3.0, 4.6, 2.8, { width: 1.5 });
  label(s, 3.5, 2.45, 1.3, "1 ... *", { fontSize: 11 });
  arrow(s, 3.6, 3.6, 4.6, 5.6, { width: 1.5 });
  label(s, 3.35, 4.55, 1.3, "1 ... *", { fontSize: 11 });
  arrow(s, 7.8, 2.6, 9.0, 2.6, { width: 1.5, dash: "dash" });
  label(s, 7.9, 2.2, 1.2, "uses", { fontSize: 11 });
  arrow(s, 7.8, 5.6, 9.0, 5.6, { width: 1.5, dash: "dash" });
  label(s, 7.9, 5.2, 1.2, "guarded by", { fontSize: 10 });
  s.addText("Solid arrows = ownership (one User has many HistoryLogs / Feedback). Dashed arrows = dependency (routes use services).", {
    x: 0.6, y: 7.0, w: 12.2, h: 0.4, fontFace: FONT, fontSize: 11, italic: true, color: C.gray, align: "center",
  });
}

// ================= SLIDE 9: Class Diagram Example =================
{
  const s = slideBase("Class Diagram — Worked Example", "Real object instances created when a user debugs code");
  const objs = [
    ["user : User", ['_id = "665f...a1"', 'name = "Somnath"', 'email = "som@example.com"', 'password = "$2a$10$Xk..." (bcrypt hash)'], C.blue],
    ["log : HistoryLog", ['userId = "665f...a1"  →  links to user', 'action = "debug"', 'language = "Python"', 'inputText = "def add(a,b) return a+b"', 'outputText = "def add(a, b): return a + b"'], C.cyan],
    ["fb : Feedback", ['userId = "665f...a1"  →  links to user', "rating = 5", 'comments = "Fixed my bug instantly!"'], C.cyan],
  ];
  let y = 1.8;
  objs.forEach(o => {
    const h = 0.5 + o[1].length * 0.3 + 0.2;
    s.addShape("rect", { x: 0.7, y, w: 5.9, h: 0.45, fill: { color: o[2] }, line: { color: C.navy, width: 1 } });
    s.addText(o[0], { x: 0.7, y, w: 5.9, h: 0.45, align: "center", valign: "middle", fontFace: FONT, fontSize: 13, bold: true, color: C.white, underline: true });
    s.addShape("rect", { x: 0.7, y: y + 0.45, w: 5.9, h: h - 0.45, fill: { color: C.white }, line: { color: C.navy, width: 1 } });
    s.addText(o[1].map(t => ({ text: t, options: { breakLine: true } })), { x: 0.9, y: y + 0.55, w: 5.6, h: h - 0.6, fontFace: FONT, fontSize: 11.5, color: C.navy, valign: "top" });
    y += h + 0.3;
  });
  box(s, 7.1, 1.8, 5.5, 4.9, "", { line: C.line });
  s.addText("What happens in code:", { x: 7.4, y: 2.0, w: 5, h: 0.4, fontFace: FONT, fontSize: 15, bold: true, color: C.navy });
  s.addText([
    { text: "1. Somnath logs in — AuthMiddleware.verifyToken() maps his JWT to userId 665f...a1.", options: { bullet: true, breakLine: true } },
    { text: "2. He pastes broken Python. LLMService.debugCode() sends it to Gemini, which finds the missing colon.", options: { bullet: true, breakLine: true } },
    { text: '3. A HistoryLog instance is created with action = "debug" and both the broken input and corrected output.', options: { bullet: true, breakLine: true } },
    { text: "4. He rates the fix 5 stars — a Feedback instance is stored, linked by the same userId.", options: { bullet: true, breakLine: true } },
    { text: "5. Later, History tab calls HistoryLog.findByUser(userId) — he sees only HIS records.", options: { bullet: true, breakLine: true } },
  ], { x: 7.4, y: 2.5, w: 5, h: 4, fontFace: FONT, fontSize: 12.5, color: C.navy, valign: "top", paraSpaceAfter: 8 });
}

// ================= SLIDE 10: Module Deep Dive — Code Generator =================
{
  const s = slideBase("Module 1 — Code Generator", "Natural language to working code");
  s.addText("How it works", { x: 0.7, y: 1.6, w: 5.8, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: C.blue });
  s.addText([
    { text: "User describes the task in plain English and picks a target language.", options: { bullet: true, breakLine: true } },
    { text: "Backend wraps it in an expert system prompt for that language.", options: { bullet: true, breakLine: true } },
    { text: "Gemini returns complete, runnable code with comments.", options: { bullet: true, breakLine: true } },
    { text: "Result gets syntax display, Copy button and Download with correct file extension (.py, .js, .java, .cpp).", options: { bullet: true, breakLine: true } },
  ], { x: 0.9, y: 2.1, w: 5.4, h: 2.6, fontFace: FONT, fontSize: 13, color: C.navy, paraSpaceAfter: 8, valign: "top" });

  box(s, 6.7, 1.6, 6.0, 1.5, "", { line: C.blue });
  s.addText("INPUT (prompt)", { x: 7.0, y: 1.72, w: 5.4, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: C.blue });
  s.addText('"Write a function that checks if a number is prime"  +  Language: Python', { x: 7.0, y: 2.1, w: 5.4, h: 0.85, fontFace: FONT, fontSize: 12.5, color: C.navy });
  arrow(s, 9.7, 3.1, 9.7, 3.5);
  box(s, 6.7, 3.5, 6.0, 3.0, "", { line: C.amber });
  s.addText("OUTPUT (generated code)", { x: 7.0, y: 3.62, w: 5.4, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: C.amber });
  s.addText("def is_prime(n):\n    \"\"\"Return True if n is a prime number.\"\"\"\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True", {
    x: 7.0, y: 4.0, w: 5.4, h: 2.4, fontFace: "Courier New", fontSize: 11, color: C.navy, valign: "top" });
}

// ================= SLIDE 11: Module Deep Dive — Code Converter =================
{
  const s = slideBase("Module 2 — Code Converter", "Translate code between languages while preserving logic");
  s.addText("How it works", { x: 0.7, y: 1.6, w: 5.8, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: C.blue });
  s.addText([
    { text: "User pastes source code and selects From and To languages.", options: { bullet: true, breakLine: true } },
    { text: "AI translates idiomatically — not line-by-line — using the target language's conventions.", options: { bullet: true, breakLine: true } },
    { text: "Variable names, logic and structure are preserved.", options: { bullet: true, breakLine: true } },
    { text: "Both panels are shown side by side for easy comparison.", options: { bullet: true, breakLine: true } },
  ], { x: 0.9, y: 2.1, w: 5.4, h: 2.6, fontFace: FONT, fontSize: 13, color: C.navy, paraSpaceAfter: 8, valign: "top" });

  box(s, 6.7, 1.6, 2.9, 4.6, "", { line: C.blue });
  s.addText("FROM: Python", { x: 6.9, y: 1.72, w: 2.5, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: C.blue });
  s.addText("def greet(name):\n    return (\n      f\"Hello, {name}!\"\n    )\n\nprint(greet(\"Som\"))", { x: 6.9, y: 2.15, w: 2.6, h: 3.8, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });
  arrow(s, 9.6, 3.9, 9.9, 3.9);
  box(s, 9.9, 1.6, 2.9, 4.6, "", { line: C.amber });
  s.addText("TO: JavaScript", { x: 10.1, y: 1.72, w: 2.5, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: C.amber });
  s.addText("function greet(name) {\n  return (\n    `Hello, ${name}!`\n  );\n}\n\nconsole.log(\n  greet(\"Som\")\n);", { x: 10.1, y: 2.15, w: 2.6, h: 3.8, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });
}

// ================= SLIDE 12: Module Deep Dive — Code Debugger =================
{
  const s = slideBase("Module 3 — Code Debugger", "Find and fix syntax & logical errors automatically");
  s.addText("How it works", { x: 0.7, y: 1.6, w: 5.8, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: C.blue });
  s.addText([
    { text: "User pastes buggy code and selects its language.", options: { bullet: true, breakLine: true } },
    { text: "AI analyses it and returns a structured list of issues — each with a type (Syntax / Logic) and explanation.", options: { bullet: true, breakLine: true } },
    { text: "A fully corrected version of the code is returned alongside.", options: { bullet: true, breakLine: true } },
    { text: "Issues are shown as colour-coded badges; corrected code is copyable.", options: { bullet: true, breakLine: true } },
  ], { x: 0.9, y: 2.1, w: 5.4, h: 2.6, fontFace: FONT, fontSize: 13, color: C.navy, paraSpaceAfter: 8, valign: "top" });

  box(s, 6.7, 1.6, 6.0, 1.6, "", { line: "DC2626" });
  s.addText("BUGGY INPUT", { x: 7.0, y: 1.72, w: 5.4, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: "DC2626" });
  s.addText("def divide(a, b)\n    result = a / b\n    print(result", { x: 7.0, y: 2.1, w: 5.4, h: 1.0, fontFace: "Courier New", fontSize: 11, color: C.navy, valign: "top" });
  arrow(s, 9.7, 3.2, 9.7, 3.55);
  box(s, 6.7, 3.55, 6.0, 1.35, "", { line: C.cyan });
  s.addText("ISSUES FOUND", { x: 7.0, y: 3.65, w: 5.4, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: C.cyan });
  s.addText("1. Syntax Error — missing ':' after function definition\n2. Syntax Error — unclosed parenthesis in print()\n3. Logic Warning — no zero-division check for b", { x: 7.0, y: 4.0, w: 5.4, h: 0.85, fontFace: FONT, fontSize: 11, color: C.navy, valign: "top" });
  arrow(s, 9.7, 4.9, 9.7, 5.25);
  box(s, 6.7, 5.25, 6.0, 1.55, "", { line: "16A34A" });
  s.addText("CORRECTED CODE", { x: 7.0, y: 5.35, w: 5.4, h: 0.35, fontFace: FONT, fontSize: 12, bold: true, color: "16A34A" });
  s.addText("def divide(a, b):\n    if b == 0:\n        raise ValueError(\"Cannot divide by zero\")\n    print(a / b)", { x: 7.0, y: 5.7, w: 5.4, h: 1.05, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });
}

// ================= SLIDE 13: Project Structure =================
{
  const s = slideBase("Project Structure", "Clean separation of frontend and backend");
  s.addText("backend/", { x: 0.8, y: 1.7, w: 5.5, h: 0.4, fontFace: "Courier New", fontSize: 16, bold: true, color: C.cyan });
  s.addText(
    "src/\n  server.js           — Express app entry point\n  config/db.js        — MongoDB connect + fallback\n  middleware/\n    authMiddleware.js  — JWT verification\n  models/schemas.js   — User, HistoryLog, Feedback\n  routes/\n    auth.js            — register / login\n    code.js            — generate, convert, debug,\n                          history, feedback\n  services/\n    llmService.js      — Gemini / mock AI\n    dbFallback.js      — JSON database engine\ndata/local_db.json    — fallback storage\n.env                  — secrets (gitignored)",
    { x: 1.0, y: 2.15, w: 5.6, h: 4.9, fontFace: "Courier New", fontSize: 11, color: C.navy, valign: "top" });

  s.addText("frontend/", { x: 7.0, y: 1.7, w: 5.5, h: 0.4, fontFace: "Courier New", fontSize: 16, bold: true, color: C.blue });
  s.addText(
    "src/\n  App.jsx             — routing + auth state\n  components/\n    Auth.jsx           — login / register form\n    Dashboard.jsx      — tab navigation shell\n    CodeGenerator.jsx  — generate module UI\n    CodeConverter.jsx  — convert module UI\n    CodeDebugger.jsx   — debug module UI\n    HistoryLog.jsx     — past activity list\n    FeedbackForm.jsx   — star rating form\n    CodeViewer.jsx     — code display + download\nvite.config.js        — dev server + API proxy",
    { x: 7.2, y: 2.15, w: 5.6, h: 4.9, fontFace: "Courier New", fontSize: 11, color: C.navy, valign: "top" });
}

// ================= SLIDE 14: How to Run =================
{
  const s = slideBase("How to Run the Project", "Two terminals, three minutes");
  const steps = [
    ["1", "Configure", "Copy backend/.env.example to backend/.env. Set JWT_SECRET (any random string) and GEMINI_API_KEY. MONGODB_URI is optional — without it the JSON fallback database is used."],
    ["2", "Start backend", "cd backend  →  npm install  →  npm start.  Server runs at http://localhost:5000 (health check: /health)."],
    ["3", "Start frontend", "cd frontend  →  npm install  →  npm run dev.  Vite serves the app at http://localhost:5173 and proxies /api calls to the backend."],
    ["4", "Use the app", "Open http://localhost:5173, register an account, and start generating, converting and debugging code."],
  ];
  steps.forEach((st, i) => {
    const y = 1.8 + i * 1.25;
    s.addShape("roundRect", { x: 0.7, y, w: 0.75, h: 0.75, rectRadius: 0.1, fill: { color: C.blue } });
    s.addText(st[0], { x: 0.7, y, w: 0.75, h: 0.75, align: "center", valign: "middle", fontFace: FONT, fontSize: 22, bold: true, color: C.white });
    s.addText(st[1], { x: 1.7, y, w: 2.5, h: 0.75, valign: "middle", fontFace: FONT, fontSize: 16, bold: true, color: C.navy });
    s.addText(st[2], { x: 4.3, y, w: 8.4, h: 1.05, valign: "middle", fontFace: FONT, fontSize: 12.5, color: C.navy });
  });
}

// ================= SLIDE: Use-Case Diagram =================
{
  const s = slideBase("Use-Case Diagram", "What each actor can do in the system");
  // Actor: User (stick figure approximation: circle + lines via shapes)
  s.addShape("ellipse", { x: 1.15, y: 2.2, w: 0.5, h: 0.5, fill: { color: C.white }, line: { color: C.navy, width: 1.5 } });
  s.addShape("line", { x: 1.4, y: 2.7, w: 0, h: 0.9, line: { color: C.navy, width: 1.5 } });   // body
  s.addShape("line", { x: 1.05, y: 2.95, w: 0.7, h: 0, line: { color: C.navy, width: 1.5 } }); // arms
  s.addShape("line", { x: 1.4, y: 3.6, w: -0.3, h: 0.5, line: { color: C.navy, width: 1.5 } }); // leg L
  s.addShape("line", { x: 1.4, y: 3.6, w: 0.3, h: 0.5, line: { color: C.navy, width: 1.5 } });  // leg R
  s.addText("User", { x: 0.75, y: 4.15, w: 1.3, h: 0.35, align: "center", fontFace: FONT, fontSize: 13, bold: true, color: C.navy });

  // Actor: Gemini AI (right side)
  s.addShape("ellipse", { x: 11.7, y: 2.2, w: 0.5, h: 0.5, fill: { color: C.white }, line: { color: C.amber, width: 1.5 } });
  s.addShape("line", { x: 11.95, y: 2.7, w: 0, h: 0.9, line: { color: C.amber, width: 1.5 } });
  s.addShape("line", { x: 11.6, y: 2.95, w: 0.7, h: 0, line: { color: C.amber, width: 1.5 } });
  s.addShape("line", { x: 11.95, y: 3.6, w: -0.3, h: 0.5, line: { color: C.amber, width: 1.5 } });
  s.addShape("line", { x: 11.95, y: 3.6, w: 0.3, h: 0.5, line: { color: C.amber, width: 1.5 } });
  s.addText("Gemini AI\n(external)", { x: 11.25, y: 4.15, w: 1.5, h: 0.6, align: "center", fontFace: FONT, fontSize: 12, bold: true, color: C.amber });

  // System boundary
  s.addShape("rect", { x: 3.1, y: 1.65, w: 7.1, h: 5.45, fill: { color: C.white }, line: { color: C.line, width: 1.25 } });
  s.addText("AI Code Wizard System", { x: 3.1, y: 1.72, w: 7.1, h: 0.35, align: "center", fontFace: FONT, fontSize: 12, bold: true, color: C.gray });

  // Use cases (ellipses)
  const cases = [
    ["Register / Login", 4.0, 2.3],
    ["Generate Code", 6.9, 2.3],
    ["Convert Code", 4.0, 3.5],
    ["Debug Code", 6.9, 3.5],
    ["View History", 4.0, 4.7],
    ["Submit Feedback", 6.9, 4.7],
    ["Download / Copy Code", 5.45, 5.9],
  ];
  cases.forEach(([t, x, y]) => {
    s.addShape("ellipse", { x, y, w: 2.4, h: 0.85, fill: { color: C.light }, line: { color: C.blue, width: 1.25 } });
    s.addText(t, { x, y, w: 2.4, h: 0.85, align: "center", valign: "middle", fontFace: FONT, fontSize: 11.5, bold: true, color: C.navy });
  });

  // User connections
  arrow(s, 1.9, 2.95, 4.0, 2.72);
  arrow(s, 1.9, 3.1, 4.0, 3.9);
  arrow(s, 1.9, 3.3, 4.0, 5.1);
  arrow(s, 1.9, 3.5, 5.45, 6.3);
  // AI connections (the three AI-powered use cases)
  arrow(s, 11.6, 2.95, 9.3, 2.72, { color: C.amber });
  arrow(s, 11.6, 3.2, 9.3, 3.9, { color: C.amber });
  label(s, 9.5, 2.1, 2.0, "AI processes request", { color: C.amber });
}

// ================= SLIDE: Sequence Diagram =================
{
  const s = slideBase("Sequence Diagram — Generate Code", "Message flow between components over time");
  const actors = [
    ["User", 0.8, C.navy],
    ["React Frontend", 3.15, C.blue],
    ["Express API", 5.7, C.cyan],
    ["Auth Middleware", 8.1, C.gray],
    ["LLM Service", 10.3, C.amber],
    ["Database", 12.15, "16A34A"],
  ];
  // Actor boxes + lifelines
  actors.forEach(([name, x, color]) => {
    box(s, x - 0.72, 1.6, 1.6, 0.55, name, { line: color, fontSize: 11 });
    s.addShape("line", { x, y: 2.15, w: 0, h: 4.9, line: { color: C.line, width: 1, dashType: "dash" } });
  });
  const msgs = [
    // [fromX, toX, y, label]
    [0.8, 3.15, 2.6, '1. types prompt, clicks "Generate"'],
    [3.15, 5.7, 3.1, "2. POST /api/code/generate + JWT"],
    [5.7, 8.1, 3.6, "3. verify token"],
    [8.1, 5.7, 4.1, "4. token valid → userId"],
    [5.7, 10.3, 4.6, "5. generateCode(prompt, lang)"],
    [10.3, 5.7, 5.1, "6. generated code"],
    [5.7, 12.15, 5.6, "7. save HistoryLog"],
    [5.7, 3.15, 6.1, "8. 200 OK { code }"],
    [3.15, 0.8, 6.6, "9. renders code viewer"],
  ];
  msgs.forEach(([x1, x2, y, t]) => {
    arrow(s, x1, y, x2, y, { color: x1 > x2 ? C.gray : C.blue, dash: x1 > x2 ? "dash" : "solid" });
    s.addText(t, { x: Math.min(x1, x2), y: y - 0.34, w: Math.abs(x2 - x1), h: 0.3, align: "center", fontFace: FONT, fontSize: 10.5, color: C.navy });
  });
}

// ================= SLIDE: ER Diagram =================
{
  const s = slideBase("ER Diagram", "Entities, attributes and relationships in the database");
  // USERS entity
  box(s, 0.9, 2.3, 3.3, 2.6, "", { line: C.blue, lineW: 1.75 });
  s.addText("USERS", { x: 0.9, y: 2.42, w: 3.3, h: 0.4, align: "center", fontFace: FONT, fontSize: 15, bold: true, color: C.blue });
  s.addShape("line", { x: 1.1, y: 2.88, w: 2.9, h: 0, line: { color: C.line, width: 1 } });
  s.addText("PK  _id : ObjectId\n     name : String\n     email : String  (unique)\n     password : String (bcrypt)\n     createdAt : Date", {
    x: 1.15, y: 2.98, w: 2.9, h: 1.8, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });

  // HISTORY_LOGS entity
  box(s, 9.1, 1.7, 3.5, 3.1, "", { line: C.cyan, lineW: 1.75 });
  s.addText("HISTORY_LOGS", { x: 9.1, y: 1.82, w: 3.5, h: 0.4, align: "center", fontFace: FONT, fontSize: 15, bold: true, color: C.cyan });
  s.addShape("line", { x: 9.3, y: 2.28, w: 3.1, h: 0, line: { color: C.line, width: 1 } });
  s.addText("PK  _id : ObjectId\nFK  userId : ObjectId\n     actionType : String\n     inputCode : String\n     outputCode : String\n     language : String\n     timestamp : Date", {
    x: 9.35, y: 2.38, w: 3.1, h: 2.3, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });

  // FEEDBACK entity
  box(s, 9.1, 5.0, 3.5, 2.2, "", { line: C.amber, lineW: 1.75 });
  s.addText("FEEDBACK", { x: 9.1, y: 5.12, w: 3.5, h: 0.4, align: "center", fontFace: FONT, fontSize: 15, bold: true, color: C.amber });
  s.addShape("line", { x: 9.3, y: 5.58, w: 3.1, h: 0, line: { color: C.line, width: 1 } });
  s.addText("PK  _id : ObjectId\nFK  userId : ObjectId\n     rating : Number (1-5)\n     comments : String", {
    x: 9.35, y: 5.68, w: 3.1, h: 1.4, fontFace: "Courier New", fontSize: 10.5, color: C.navy, valign: "top" });

  // Relationship diamonds
  s.addShape("diamond", { x: 5.6, y: 2.5, w: 2.1, h: 1.0, fill: { color: C.white }, line: { color: C.cyan, width: 1.5 } });
  s.addText("performs", { x: 5.6, y: 2.5, w: 2.1, h: 1.0, align: "center", valign: "middle", fontFace: FONT, fontSize: 12, bold: true, color: C.cyan });
  s.addShape("diamond", { x: 5.6, y: 5.0, w: 2.1, h: 1.0, fill: { color: C.white }, line: { color: C.amber, width: 1.5 } });
  s.addText("submits", { x: 5.6, y: 5.0, w: 2.1, h: 1.0, align: "center", valign: "middle", fontFace: FONT, fontSize: 12, bold: true, color: C.amber });

  // Connections with cardinality
  s.addShape("line", { x: 4.2, y: 3.1, w: 1.4, h: -0.1, line: { color: C.cyan, width: 1.5 } });
  s.addShape("line", { x: 7.7, y: 3.0, w: 1.4, h: 0.2, line: { color: C.cyan, width: 1.5 } });
  s.addShape("line", { x: 4.2, y: 4.3, w: 1.4, h: 1.2, line: { color: C.amber, width: 1.5 } });
  s.addShape("line", { x: 7.7, y: 5.5, w: 1.4, h: 0.4, line: { color: C.amber, width: 1.5 } });
  label(s, 4.25, 2.72, 0.6, "1", { fontSize: 13, color: C.navy });
  label(s, 8.4, 2.68, 0.6, "N", { fontSize: 13, color: C.navy });
  label(s, 4.25, 4.45, 0.6, "1", { fontSize: 13, color: C.navy });
  label(s, 8.4, 5.35, 0.6, "N", { fontSize: 13, color: C.navy });

  s.addText("One user performs many history actions and submits many feedback entries. Every child record stores the owner's userId — this is how per-user data isolation is enforced.", {
    x: 0.9, y: 6.6, w: 7.4, h: 0.7, fontFace: FONT, fontSize: 12, italic: true, color: C.gray });
}

// ================= SLIDE: Challenges & Learnings =================
{
  const s = slideBase("Challenges Faced & Key Learnings", "What we solved while building the project");
  const rows = [
    ["Database availability", "MongoDB Atlas can be unreachable (IP whitelist, network blocks).", "Built an automatic JSON-file fallback database so the app never goes down in development."],
    ["AI reliability", "External AI APIs can fail, rate-limit, or return malformed output.", "Added a mock AI mode + response validation so every request returns a usable result."],
    ["Secret management", "API keys were accidentally committed and GitHub blocked the push.", "Moved secrets to a gitignored .env file and rewrote git history to remove the leak."],
    ["Per-user security", "All users' data lives in shared collections.", "JWT middleware extracts userId on every request; every query filters by it."],
  ];
  s.addText("Challenge", { x: 0.7, y: 1.7, w: 2.6, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: C.blue });
  s.addText("Problem", { x: 3.5, y: 1.7, w: 4.4, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: C.blue });
  s.addText("Solution / Learning", { x: 8.1, y: 1.7, w: 4.6, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: C.blue });
  s.addShape("line", { x: 0.7, y: 2.12, w: 12.0, h: 0, line: { color: C.blue, width: 1.5 } });
  rows.forEach((r, i) => {
    const y = 2.3 + i * 1.2;
    s.addText(r[0], { x: 0.7, y, w: 2.6, h: 1.1, fontFace: FONT, fontSize: 13, bold: true, color: C.navy, valign: "top" });
    s.addText(r[1], { x: 3.5, y, w: 4.4, h: 1.1, fontFace: FONT, fontSize: 12, color: C.navy, valign: "top" });
    s.addText(r[2], { x: 8.1, y, w: 4.6, h: 1.1, fontFace: FONT, fontSize: 12, color: C.navy, valign: "top" });
    if (i < rows.length - 1) s.addShape("line", { x: 0.7, y: y + 1.08, w: 12.0, h: 0, line: { color: C.line, width: 0.75 } });
  });
}

// ================= SLIDE 15: Database Design =================
{
  const s = slideBase("Database Design", "MongoDB collections with automatic JSON-file fallback");
  const tables = [
    ["users", ["_id (PK)", "name", "email (unique index)", "password (bcrypt hash)", "createdAt"]],
    ["historylogs", ["_id (PK)", "userId (FK → users)", "action (generate/convert/debug)", "language", "inputText / outputText", "createdAt"]],
    ["feedbacks", ["_id (PK)", "userId (FK → users)", "rating (1-5)", "comments", "createdAt"]],
  ];
  tables.forEach((t, i) => {
    const x = 0.7 + i * 4.25;
    s.addShape("rect", { x, y: 1.9, w: 3.9, h: 0.5, fill: { color: C.navy } });
    s.addText(t[0], { x, y: 1.9, w: 3.9, h: 0.5, align: "center", valign: "middle", fontFace: FONT, fontSize: 15, bold: true, color: C.white });
    const h = t[1].length * 0.34 + 0.2;
    s.addShape("rect", { x, y: 2.4, w: 3.9, h, fill: { color: C.white }, line: { color: C.navy, width: 1 } });
    s.addText(t[1].map(f => ({ text: f, options: { bullet: true, breakLine: true } })), { x: x + 0.2, y: 2.5, w: 3.6, h: h - 0.15, fontFace: FONT, fontSize: 12, color: C.navy, valign: "top" });
  });
  box(s, 0.7, 5.3, 12.0, 1.5, "", { line: C.amber, lineW: 1.5 });
  s.addText("Resilience feature — dual database strategy:", { x: 1.0, y: 5.45, w: 11.4, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: C.amber });
  s.addText("On startup the server attempts MongoDB Atlas. If unreachable (bad URI, no internet, IP not whitelisted), it automatically switches to a local JSON database (backend/data/local_db.json) that implements the same interface — users, history and feedback all keep working with zero code changes.", {
    x: 1.0, y: 5.85, w: 11.4, h: 0.85, fontFace: FONT, fontSize: 12.5, color: C.navy });
}

// ================= SLIDE 11: Security =================
{
  const s = slideBase("Security Measures", "Protecting users and their data");
  const items = [
    ["Password hashing", "Passwords are never stored in plain text — bcryptjs with salt rounds hashes them before saving."],
    ["JWT authentication", "Login issues a signed JSON Web Token; every protected API call must present it in the Authorization header."],
    ["Route protection", "Auth middleware rejects requests with missing/invalid/expired tokens (HTTP 401) before any handler runs."],
    ["Per-user data isolation", "History and feedback queries always filter by the userId decoded from the token — users can never read each other's data."],
    ["Secrets kept out of Git", ".env files are gitignored; API keys and JWT secret never enter the repository (enforced by GitHub push protection)."],
    ["Input validation", "Register/login payloads are validated server-side; malformed requests get clear 400 errors."],
  ];
  items.forEach((it, i) => {
    const x = 0.7 + (i % 2) * 6.2, y = 1.7 + Math.floor(i / 2) * 1.72;
    box(s, x, y, 5.85, 1.5, "", { line: C.line });
    s.addText(it[0], { x: x + 0.3, y: y + 0.15, w: 5.3, h: 0.4, fontFace: FONT, fontSize: 15, bold: true, color: C.cyan });
    s.addText(it[1], { x: x + 0.3, y: y + 0.58, w: 5.3, h: 0.85, fontFace: FONT, fontSize: 11.5, color: C.navy });
  });
}

// ================= SLIDE 12: API Endpoints =================
{
  const s = slideBase("REST API Endpoints", "Clean, resource-oriented API surface");
  const rows = [
    ["Method", "Endpoint", "Auth", "Purpose"],
    ["POST", "/api/auth/register", "No", "Create account (name, email, password)"],
    ["POST", "/api/auth/login", "No", "Authenticate, returns JWT token"],
    ["POST", "/api/code/generate", "Yes", "Generate code from a natural-language prompt"],
    ["POST", "/api/code/convert", "Yes", "Convert code between languages"],
    ["POST", "/api/code/debug", "Yes", "Find issues & return corrected code"],
    ["GET", "/api/code/history", "Yes", "Fetch the logged-in user's history"],
    ["POST", "/api/code/feedback", "Yes", "Submit a rating + comments"],
    ["GET", "/health", "No", "Server health check"],
  ];
  const tableRows = rows.map((r, i) => r.map(cell => ({
    text: cell,
    options: {
      fontFace: FONT, fontSize: i === 0 ? 14 : 13, bold: i === 0,
      color: i === 0 ? C.white : C.navy,
      fill: { color: i === 0 ? C.navy : i % 2 ? "EFF6FF" : C.white },
      align: "left", valign: "middle",
    },
  })));
  s.addTable(tableRows, { x: 0.8, y: 1.8, w: 11.7, colW: [1.4, 3.6, 1.0, 5.7], border: { type: "solid", color: C.line, pt: 0.75 }, rowH: 0.52 });
}

// ================= SLIDE 13: Future Scope & Conclusion =================
{
  const s = slideBase("Future Scope & Conclusion", "");
  s.addText("Future Enhancements", { x: 0.7, y: 1.5, w: 5.8, h: 0.5, fontFace: FONT, fontSize: 20, bold: true, color: C.blue });
  s.addText([
    { text: "Syntax-highlighted code editor (Monaco / CodeMirror)", options: { bullet: true, breakLine: true } },
    { text: "Support for more languages (Go, Rust, TypeScript)", options: { bullet: true, breakLine: true } },
    { text: "Code explanation & complexity analysis mode", options: { bullet: true, breakLine: true } },
    { text: "Share generated snippets via public links", options: { bullet: true, breakLine: true } },
    { text: "Team workspaces and collaboration", options: { bullet: true, breakLine: true } },
    { text: "Streaming AI responses (token-by-token output)", options: { bullet: true, breakLine: true } },
  ], { x: 0.9, y: 2.1, w: 5.6, h: 3.6, fontFace: FONT, fontSize: 14, color: C.navy, paraSpaceAfter: 10, valign: "top" });

  s.addText("Conclusion", { x: 7.0, y: 1.5, w: 5.6, h: 0.5, fontFace: FONT, fontSize: 20, bold: true, color: C.blue });
  box(s, 7.0, 2.1, 5.6, 3.9, "", { line: C.line });
  s.addText("AI Code Wizard unifies code generation, conversion and debugging into one secure full-stack application. Its layered architecture — React frontend, Express REST API, Gemini AI engine and MongoDB storage — is production-shaped, while automatic fallbacks (Mock AI, JSON database) make it resilient enough to demo anywhere, even offline.\n\nThe project demonstrates practical skills across the full stack: REST API design, JWT security, database modelling, third-party AI integration and graceful degradation.", {
    x: 7.3, y: 2.35, w: 5.0, h: 3.5, fontFace: FONT, fontSize: 13.5, color: C.navy, valign: "top" });
  s.addText("Thank You — Questions?", { x: 0.7, y: 6.5, w: 12, h: 0.6, align: "center", fontFace: FONT, fontSize: 22, bold: true, color: C.navy });
}

pptx.writeFile({ fileName: __dirname + "/AI-Code-Wizard-Presentation.pptx" }).then(() => {
  console.log("PPTX created successfully");
});
