import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, ExternalLink, Download, Terminal, ChevronRight, Circle } from "lucide-react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');`;

const FILES = [
  { id: "home", label: "home.tsx", icon: "tsx" },
  { id: "about", label: "about.tsx", icon: "tsx" },
  { id: "experience", label: "experience.log", icon: "log" },
  { id: "projects", label: "projects/", icon: "dir" },
  { id: "skills", label: "skills.json", icon: "json" },
  { id: "achievements", label: "achievements.md", icon: "md" },
  { id: "volunteer", label: "volunteer.yml", icon: "yml" },
  { id: "contact", label: "contact.sh", icon: "sh" },
];

const ICON_COLORS = {
  tsx: "#6FD8C7",
  log: "#8A93A6",
  dir: "#E8A33D",
  json: "#E8A33D",
  md: "#B98EE8",
  yml: "#E8615D",
  sh: "#6FD8C7",
};

const PROJECTS = [
  {
    name: "Lost2Found",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    desc: "A lost & found item listing platform. Designed MongoDB schemas from scratch and wired up Cloudinary CDN for image storage — currently holding 50+ active listings without breaking a sweat.",
    links: { github: "https://github.com/diyakotru/Lost_and_Found.git", live: "https://lostandfound-igdtuw.vercel.app/" },
    file: "lost2found.js",
  },
  {
    name: "IOT Based Smart Miner Helmet",
    stack: ["ESP32", "Arduino", "ThingSpeak", "IoT"],
    desc: "A safety helmet wired with gas, flame, heat, LDR and MPU6050 sensors. Streams live readings to ThingSpeak over Wi-Fi at 1–2s latency, feeding a dashboard that fires alerts across 5+ risk categories.",
    links: { github: "https://github.com/diyakotru/Saas-Smart-Helmet.git", live: "https://saas-smart-helmet-iot.vercel.app/" },
    file: "miner_helmet.ino",
  },
  {
    name: "CacheFlow — LRU Cache Simulator",
    stack: ["Java", "HashMap", "Doubly Linked List"],
    desc: "An LRU cache built from a HashMap + doubly linked list — O(1) get, put, and eviction. Tracks hit/miss ratio and size live, with a full operation log for debugging.",
    links: { github: "https://github.com/diyakotru/CacheFlow.git", live: "#" },
    file: "CacheFlow.java",
  },
];

const SKILLS = {
  languages: ["Java", "Python", "C"],
  web: ["React.js", "Node.js", "Express.js", "MongoDB", "SQL", "HTML", "CSS", "Tailwind CSS"],
  tools: ["Git", "GitHub", "Vercel", "Render", "Figma", "VS Code", "IntelliJ IDEA"],
  fundamentals: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems"],
};

const ACHIEVEMENTS = [
  { title: "eBay Machine Learning Challenge — Winner", detail: "Built an NER pipeline on German motor parts listings." },
  { title: "450+ DSA problems solved", detail: "LeetCode rating 1624 · CodeChef rating 1388." },
  { title: "Finivesta Bidding Blitz — 1st Place", detail: "Among 40+ teams, IGDTUW." },
  { title: "Hackavensis'26 (MSIT) — 2nd Runner-Up", detail: "24-hour hackathon against competitive teams." },
  { title: "Hack4Delhi — Top 80", detail: "Out of 4,857 registered teams." },
  { title: "GSSoC'25 — Top 37.7% contributor", detail: "10+ pull requests merged into open source." },
];

function useTypewriter(lines, startDelay = 300, speed = 28) {
  const [output, setOutput] = useState([]);
  const [done, setDone] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let timers = [];
    let acc = [];
    setOutput([]);
    setDone(false);

    function typeLine(lineIdx, charIdx) {
      if (cancelled) return;
      if (lineIdx >= lines.length) {
        setDone(true);
        return;
      }
      const line = lines[lineIdx];
      if (charIdx === 0) acc = [...acc, ""];
      if (charIdx <= line.text.length) {
        acc[lineIdx] = line.text.slice(0, charIdx);
        setOutput([...acc]);
        const t = setTimeout(() => typeLine(lineIdx, charIdx + 1), line.speed || speed);
        timers.push(t);
      } else {
        const t = setTimeout(() => typeLine(lineIdx + 1, 0), line.pause || 250);
        timers.push(t);
      }
    }
    const t0 = setTimeout(() => typeLine(0, 0), startDelay);
    timers.push(t0);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);
  return { output, done };
}

function Cursor() {
  return <span className="dk-cursor" aria-hidden="true">▌</span>;
}

function SectionHeader({ n, name, comment }) {
  return (
    <div className="dk-section-head">
      <span className="dk-linenum">{n}</span>
      <span className="dk-comment">// {comment}</span>
    </div>
  );
}

function Tag({ children, color = "cyan" }) {
  return <span className={`dk-tag dk-tag-${color}`}>{children}</span>;
}

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const sectionRefs = useRef({});
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.dataset.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setNavOpen(false);
  };

  const heroLines = [
    { text: "$ whoami", speed: 45, pause: 400 },
    { text: "Diya Kotru - CS undergrad @ IGDTUW", speed: 18, pause: 150 },
    { text: "Full-stack developer · DSA enthusiast", speed: 18, pause: 150 },
    { text: "$ cat status.txt", speed: 45, pause: 400 },
    { text: "Building things, breaking cache, fixing it in O(1).", speed: 14, pause: 600 },
  ];
  const { output: heroOut, done: heroDone } = useTypewriter(heroLines);

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Diya_Kotru_Resume%20(1).pdf";
    link.download = "Diya_Kotru_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const timeStr = clock.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div className="dk-root">
      <style>{`
        ${FONT_IMPORT}
        .dk-root {
          --bg: #0A0E17;
          --bg-elevated: #0F1420;
          --bg-card: #10161F;
          --border: #1E2733;
          --border-soft: #161D28;
          --text-primary: #E6E8EB;
          --text-dim: #6B7688;
          --text-dimmer: #4B5566;
          --amber: #E8A33D;
          --cyan: #6FD8C7;
          --violet: #B98EE8;
          --red: #E8615D;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text-primary);
          min-height: 100vh;
          position: relative;
          background-image:
            radial-gradient(ellipse 900px 500px at 15% -5%, rgba(232,163,61,0.07), transparent),
            radial-gradient(ellipse 700px 500px at 100% 15%, rgba(111,216,199,0.06), transparent);
        }
        .dk-root * { box-sizing: border-box; }
        .dk-mono { font-family: 'JetBrains Mono', monospace; }

        /* scanline texture */
        .dk-root::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          background: repeating-linear-gradient(180deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 3px);
          z-index: 1;
          opacity: 0.5;
        }

        .dk-cursor {
          display: inline-block;
          color: var(--amber);
          animation: dk-blink 1s step-start infinite;
        }
        @keyframes dk-blink { 50% { opacity: 0; } }

        /* Top bar */
        .dk-topbar {
          position: sticky;
          top: 0;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          height: 44px;
          padding: 0 14px;
          background: rgba(10,14,23,0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border-soft);
        }
        .dk-topbar-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .dk-dots { display: flex; gap: 6px; flex-shrink: 0; }
        .dk-dot { width: 10px; height: 10px; border-radius: 50%; }
        .dk-breadcrumb {
          font-size: 12.5px;
          color: var(--text-dim);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dk-breadcrumb b { color: var(--text-primary); font-weight: 600; }
        .dk-topbar-right { display: flex; align-items: center; gap: 14px; }
        .dk-clock { font-size: 12px; color: var(--text-dimmer); }
        .dk-menu-btn {
          display: none;
          background: none; border: 1px solid var(--border); border-radius: 4px;
          color: var(--text-dim); padding: 5px 9px; font-size: 11px; cursor: pointer;
          font-family: 'JetBrains Mono', monospace;
        }

        .dk-layout {
          display: grid;
          grid-template-columns: 236px 1fr;
          position: relative;
          z-index: 2;
        }

        /* Sidebar */
        .dk-sidebar {
          position: sticky;
          top: 44px;
          height: calc(100vh - 44px);
          border-right: 1px solid var(--border-soft);
          background: var(--bg-elevated);
          padding: 18px 0;
          overflow-y: auto;
        }
        .dk-sidebar-label {
          font-size: 10.5px;
          letter-spacing: 0.12em;
          color: var(--text-dimmer);
          padding: 0 18px 10px;
          font-weight: 700;
        }
        .dk-tree-root {
          padding: 0 10px 16px;
          font-size: 10.5px;
          letter-spacing: 0.08em;
          color: var(--amber);
          font-weight: 700;
          padding-left: 18px;
          padding-bottom: 8px;
        }
        .dk-file {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 7px 18px 7px 26px;
          font-size: 13px;
          color: var(--text-dim);
          cursor: pointer;
          border-left: 2px solid transparent;
          transition: background 0.15s, color 0.15s;
          font-family: 'JetBrains Mono', monospace;
        }
        .dk-file:hover { background: rgba(255,255,255,0.03); color: var(--text-primary); }
        .dk-file.active {
          background: rgba(232,163,61,0.08);
          color: var(--text-primary);
          border-left: 2px solid var(--amber);
        }
        .dk-file-dot { width: 6px; height: 6px; border-radius: 1px; flex-shrink: 0; }
        .dk-sidebar-footer {
          margin-top: 20px;
          padding: 14px 18px 0;
          border-top: 1px solid var(--border-soft);
        }
        .dk-social-row { display: flex; gap: 10px; margin-bottom: 12px; }
        .dk-social-icon {
          width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--border); border-radius: 6px; color: var(--text-dim);
          transition: all 0.15s;
        }
        .dk-social-icon:hover { color: var(--cyan); border-color: var(--cyan); }
        .dk-resume-btn {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          width: 100%; padding: 9px 0; border-radius: 6px;
          background: var(--amber); color: #14110A; font-weight: 700; font-size: 12.5px;
          border: none; cursor: pointer; font-family: 'JetBrains Mono', monospace;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .dk-resume-btn:hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(232,163,61,0.25); }

        /* Main content */
        .dk-main { min-width: 0; padding-bottom: 60px; }
        .dk-section {
          padding: 70px 44px 30px;
          max-width: 920px;
          scroll-margin-top: 60px;
        }
        .dk-section-head {
          display: flex; align-items: baseline; gap: 12px;
          margin-bottom: 26px;
        }
        .dk-linenum {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; color: var(--text-dimmer); width: 22px; text-align: right; flex-shrink: 0;
        }
        .dk-comment {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px; color: var(--text-dim);
          letter-spacing: 0.02em;
        }

        /* Hero */
        .dk-hero { padding-top: 90px; }
        .dk-terminal {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.35);
        }
        .dk-terminal-bar {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 14px; background: var(--bg-elevated);
          border-bottom: 1px solid var(--border-soft);
        }
        .dk-terminal-title {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-dimmer);
          margin-left: 6px;
        }
        .dk-terminal-body {
          padding: 22px 24px 26px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 14.5px;
          line-height: 1.9;
          min-height: 168px;
        }
        .dk-prompt-line { color: var(--cyan); }
        .dk-out-line { color: var(--text-primary); padding-left: 0; }
        .dk-hero-name {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 800;
          font-size: clamp(34px, 5vw, 54px);
          line-height: 1.08;
          margin: 30px 0 12px;
          letter-spacing: -0.01em;
        }
        .dk-hero-name .amber { color: var(--amber); }
        .dk-hero-sub {
          font-size: 16px; color: var(--text-dim); max-width: 560px; line-height: 1.65; margin-bottom: 30px;
        }
        .dk-cta-row { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
        .dk-btn {
          font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600;
          padding: 11px 20px; border-radius: 7px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
          transition: all 0.15s; border: 1px solid var(--border); background: transparent; color: var(--text-primary);
        }
        .dk-btn:hover { border-color: var(--cyan); color: var(--cyan); transform: translateY(-1px); }
        .dk-btn-primary { background: var(--amber); color: #14110A; border-color: var(--amber); }
        .dk-btn-primary:hover { border-color: var(--amber); color: #14110A; box-shadow: 0 6px 20px rgba(232,163,61,0.25); }
        .dk-stat-row { display: flex; gap: 34px; flex-wrap: wrap; }
        .dk-stat-num { font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 700; color: var(--amber); }
        .dk-stat-label { font-size: 11.5px; color: var(--text-dimmer); letter-spacing: 0.05em; }

        /* About */
        .dk-about-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; }
        .dk-about-text p { font-size: 15px; line-height: 1.85; color: var(--text-dim); margin-bottom: 16px; }
        .dk-about-text b { color: var(--text-primary); font-weight: 600; }
        .dk-edu-card {
          background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 18px 20px; margin-bottom: 14px;
        }
        .dk-edu-school { font-weight: 700; font-size: 14.5px; margin-bottom: 3px; }
        .dk-edu-degree { font-size: 13px; color: var(--text-dim); margin-bottom: 8px; }
        .dk-edu-meta { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--cyan); }
        .dk-edu-meta span:last-child { color: var(--text-dimmer); }

        /* Experience timeline */
        .dk-timeline { position: relative; padding-left: 28px; }
        .dk-timeline::before {
          content: ""; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1px; background: var(--border);
        }
        .dk-timeline-item { position: relative; padding-bottom: 34px; }
        .dk-timeline-item:last-child { padding-bottom: 0; }
        .dk-timeline-dot {
          position: absolute; left: -28px; top: 4px; width: 11px; height: 11px; border-radius: 50%;
          background: var(--bg); border: 2px solid var(--cyan);
        }
        .dk-tl-role { font-weight: 700; font-size: 15.5px; }
        .dk-tl-org { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--cyan); margin: 3px 0 2px; }
        .dk-tl-date { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--text-dimmer); margin-bottom: 10px; }
        .dk-tl-bullets { list-style: none; padding: 0; margin: 0; }
        .dk-tl-bullets li {
          font-size: 14px; color: var(--text-dim); line-height: 1.7; padding-left: 18px; position: relative; margin-bottom: 6px;
        }
        .dk-tl-bullets li::before { content: "▸"; position: absolute; left: 0; color: var(--amber); }

        /* Projects */
        .dk-project-card {
          background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px;
          margin-bottom: 18px; overflow: hidden; transition: border-color 0.2s, transform 0.2s;
        }
        .dk-project-card:hover { border-color: rgba(111,216,199,0.4); transform: translateY(-2px); }
        .dk-project-filebar {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          padding: 11px 20px; background: var(--bg-elevated); border-bottom: 1px solid var(--border-soft);
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--text-dimmer);
        }
        .dk-project-links { display: flex; gap: 12px; }
        .dk-project-links a { color: var(--text-dim); display: flex; align-items: center; gap: 4px; text-decoration: none; transition: color 0.15s; }
        .dk-project-links a:hover { color: var(--amber); }
        .dk-project-body { padding: 20px 22px 22px; }
        .dk-project-name { font-size: 17.5px; font-weight: 700; margin-bottom: 10px; }
        .dk-project-desc { font-size: 14px; color: var(--text-dim); line-height: 1.7; margin-bottom: 14px; }
        .dk-tag-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .dk-tag {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 4px 9px; border-radius: 4px;
          border: 1px solid; font-weight: 500;
        }
        .dk-tag-cyan { color: var(--cyan); border-color: rgba(111,216,199,0.35); background: rgba(111,216,199,0.06); }
        .dk-tag-amber { color: var(--amber); border-color: rgba(232,163,61,0.35); background: rgba(232,163,61,0.06); }
        .dk-tag-violet { color: var(--violet); border-color: rgba(185,142,232,0.35); background: rgba(185,142,232,0.06); }

        /* Skills */
        .dk-skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .dk-skill-block { background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 18px 20px; }
        .dk-skill-key { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: var(--violet); margin-bottom: 12px; }
        .dk-skill-key span { color: var(--text-dimmer); }

        /* Achievements */
        .dk-ach-list { display: flex; flex-direction: column; gap: 2px; }
        .dk-ach-item {
          display: flex; gap: 16px; padding: 16px 4px; border-bottom: 1px solid var(--border-soft);
        }
        .dk-ach-item:last-child { border-bottom: none; }
        .dk-ach-icon { color: var(--amber); flex-shrink: 0; margin-top: 3px; }
        .dk-ach-title { font-weight: 600; font-size: 14.5px; margin-bottom: 3px; }
        .dk-ach-detail { font-size: 13px; color: var(--text-dim); }

        /* Volunteer */
        .dk-vol-card { display: flex; gap: 20px; margin-bottom: 22px; }
        .dk-vol-marker { font-family: 'JetBrains Mono', monospace; color: var(--red); font-size: 13px; padding-top: 2px; flex-shrink: 0; }
        .dk-vol-role { font-weight: 700; font-size: 15px; }
        .dk-vol-org { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--cyan); margin: 3px 0 8px; }
        .dk-vol-desc { font-size: 14px; color: var(--text-dim); line-height: 1.7; }
        .dk-vol-date { font-size: 11px; color: var(--text-dimmer); margin-top: 6px; font-family: 'JetBrains Mono', monospace; }

        /* Contact */
        .dk-contact-term {
          background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px; overflow: hidden;
        }
        .dk-contact-body { padding: 26px 28px; font-family: 'JetBrains Mono', monospace; font-size: 14px; line-height: 2; }
        .dk-contact-body a { color: var(--cyan); text-decoration: none; border-bottom: 1px dashed rgba(111,216,199,0.4); }
        .dk-contact-body a:hover { color: var(--amber); border-color: var(--amber); }
        .dk-footer {
          text-align: center; padding: 34px 20px 10px; font-family: 'JetBrains Mono', monospace;
          font-size: 11.5px; color: var(--text-dimmer);
        }

        @media (max-width: 860px) {
          .dk-layout { grid-template-columns: 1fr; }
          .dk-sidebar {
            position: fixed; left: 0; top: 44px; width: 240px; z-index: 40;
            transform: translateX(-100%); transition: transform 0.25s ease;
            box-shadow: 20px 0 40px rgba(0,0,0,0.4);
          }
          .dk-sidebar.open { transform: translateX(0); }
          .dk-menu-btn { display: inline-block; }
          .dk-about-grid { grid-template-columns: 1fr; }
          .dk-skills-grid { grid-template-columns: 1fr; }
          .dk-section { padding: 54px 20px 20px; }
          .dk-breadcrumb { font-size: 11px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .dk-cursor { animation: none; }
          .dk-project-card, .dk-resume-btn, .dk-btn { transition: none; }
        }

        .dk-file:focus-visible, .dk-btn:focus-visible, .dk-resume-btn:focus-visible, .dk-social-icon:focus-visible {
          outline: 2px solid var(--cyan); outline-offset: 2px;
        }
      `}</style>

      {/* Top bar */}
      <div className="dk-topbar">
        <div className="dk-topbar-left">
          <button className="dk-menu-btn" onClick={() => setNavOpen((v) => !v)} aria-label="Toggle navigation">
            {navOpen ? "close" : "menu"}
          </button>
          <div className="dk-dots">
            <div className="dk-dot" style={{ background: "#E8615D" }} />
            <div className="dk-dot" style={{ background: "#E8A33D" }} />
            <div className="dk-dot" style={{ background: "#6FD8C7" }} />
          </div>
          <span className="dk-breadcrumb dk-mono">
            diya-kotru — portfolio — <b>{FILES.find((f) => f.id === active)?.label || "home.tsx"}</b>
          </span>
        </div>
        <div className="dk-topbar-right">
          <span className="dk-clock dk-mono">{timeStr} IST</span>
        </div>
      </div>

      <div className="dk-layout">
        {/* Sidebar */}
        <nav className={`dk-sidebar ${navOpen ? "open" : ""}`} aria-label="Section navigation">
          <div className="dk-tree-root">▾ PORTFOLIO</div>
          {FILES.map((f) => (
            <div
              key={f.id}
              className={`dk-file ${active === f.id ? "active" : ""}`}
              onClick={() => scrollTo(f.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && scrollTo(f.id)}
            >
              <span className="dk-file-dot" style={{ background: ICON_COLORS[f.icon] }} />
              {f.label}
            </div>
          ))}
          <div className="dk-sidebar-footer">
            <div className="dk-social-row">
              <a className="dk-social-icon" href="https://github.com/diyakotru" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={15} />
              </a>
              <a className="dk-social-icon" href="https://www.linkedin.com/in/diya-kotru-9059a2322/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={15} />
              </a>
              <a className="dk-social-icon" href="mailto:kotrudiya@gmail.com" aria-label="Email">
                <Mail size={15} />
              </a>
            </div>
            <button className="dk-resume-btn" onClick={downloadResume}>
              <Download size={14} /> Resume.pdf
            </button>
          </div>
        </nav>

        {/* Main */}
        <main className="dk-main">
          {/* HERO */}
          <section
            id="home"
            data-id="home"
            ref={(el) => (sectionRefs.current.home = el)}
            className="dk-section dk-hero"
          >
            <div className="dk-terminal">
              <div className="dk-terminal-bar">
                <div className="dk-dots">
                  <div className="dk-dot" style={{ background: "#E8615D" }} />
                  <div className="dk-dot" style={{ background: "#E8A33D" }} />
                  <div className="dk-dot" style={{ background: "#6FD8C7" }} />
                </div>
                <span className="dk-terminal-title">diya@portfolio:~</span>
              </div>
              <div className="dk-terminal-body">
                {heroOut.map((line, i) => (
                  <div key={i} className={heroLines[i]?.text.startsWith("$") ? "dk-prompt-line" : "dk-out-line"}>
                    {line}
                    {heroOut.length - 1 === i && !heroDone && <Cursor />}
                  </div>
                ))}
                {heroOut.length === 0 && <Cursor />}
              </div>
            </div>

            <h1 className="dk-hero-name">
              Diya <span className="amber">Kotru</span>
            </h1>
            <p className="dk-hero-sub">
              Computer Science undergrad at IGDTUW, building full-stack products and solving problems
              one commit at a time — from real-time pose pipelines to IoT-powered safety systems.
            </p>
            <div className="dk-cta-row">
              <button className="dk-btn dk-btn-primary" onClick={() => scrollTo("projects")}>
                <Terminal size={14} /> View projects
              </button>
              <button className="dk-btn" onClick={() => scrollTo("contact")}>
                <Mail size={14} /> Get in touch
              </button>
              <button className="dk-btn" onClick={downloadResume}>
                <Download size={14} /> Download resume
              </button>
            </div>
            <div className="dk-stat-row">
              <div>
                <div className="dk-stat-num">9.34</div>
                <div className="dk-stat-label">CGPA</div>
              </div>
              <div>
                <div className="dk-stat-num">450+</div>
                <div className="dk-stat-label">DSA PROBLEMS SOLVED</div>
              </div>
              <div>
                <div className="dk-stat-num">1624</div>
                <div className="dk-stat-label">LEETCODE RATING</div>
              </div>
              <div>
                <div className="dk-stat-num">6</div>
                <div className="dk-stat-label">HACKATHON WINS / PLACES</div>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" data-id="about" ref={(el) => (sectionRefs.current.about = el)} className="dk-section">
            <SectionHeader n="01" comment="about the developer" />
            <div className="dk-about-grid">
              <div className="dk-about-text">
                <p>
                  I'm a <b>Computer Science undergrad at Indira Gandhi Delhi Technical University for Women</b>,
                  currently holding a <b>9.34 CGPA</b>. I like building things that touch the real world —
                  whether that's a pose-tracking pipeline processing 33 landmarks a frame, or a helmet that
                  keeps miners safe underground.
                </p>
                <p>
                  Outside of shipping features, I spend a lot of time in the DSA trenches — <b>450+ problems solved</b>,
                  a <b>1624 rating on LeetCode</b>, and a habit of showing up at hackathons and walking away
                  with a trophy more often than not.
                </p>
                <p>
                  I also mentor juniors on algorithm design through <b>Protégé</b>, and lead visual branding
                  for <b>AssetMerkle</b> — because good design and good code aren't actually two different skills.
                </p>
              </div>
              <div>
                <div className="dk-edu-card">
                  <div className="dk-edu-school">IGDTUW</div>
                  <div className="dk-edu-degree">B.Tech, Computer Science &amp; Engineering</div>
                  <div className="dk-edu-meta">
                    <span>CGPA: 9.34</span>
                    <span>2024 – 2028</span>
                  </div>
                </div>
                <div className="dk-edu-card">
                  <div className="dk-edu-school">St. Mary's School</div>
                  <div className="dk-edu-degree">Grade X: 97.6% · Grade XII (PCM): 95.5%</div>
                  <div className="dk-edu-meta">
                    <span>CBSE</span>
                    <span>2012 – 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="experience" data-id="experience" ref={(el) => (sectionRefs.current.experience = el)} className="dk-section">
            <SectionHeader n="02" comment="experience.log" />
            <div className="dk-timeline">
              <div className="dk-timeline-item">
                <div className="dk-timeline-dot" />
                <div className="dk-tl-role">Software Development Engineer Intern</div>
                <div className="dk-tl-org">Momentum Controls Software and Services · Remote</div>
                <div className="dk-tl-date">Aug 2025 – Nov 2025</div>
                <ul className="dk-tl-bullets">
                  <li>Architected a real-time pose extraction pipeline using MediaPipe Pose Landmarker to detect and track 33 landmarks per frame from video input.</li>
                  <li>Engineered a frame-level landmark storage system to serialize and persist keypoint coordinates.</li>
                  <li>Optimized landmark data capture and storage throughput to support consistent, low-latency logging for real-time applications.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" data-id="projects" ref={(el) => (sectionRefs.current.projects = el)} className="dk-section">
            <SectionHeader n="03" comment="projects/ — selected work" />
            {PROJECTS.map((p) => (
              <div className="dk-project-card" key={p.name}>
                <div className="dk-project-filebar">
                  <span>{p.file}</span>
                  <div className="dk-project-links">
                    <a href={p.links.github} target="_blank" rel="noopener noreferrer">
                      <Github size={13} /> code
                    </a>
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={13} /> live
                    </a>
                  </div>
                </div>
                <div className="dk-project-body">
                  <div className="dk-project-name">{p.name}</div>
                  <div className="dk-project-desc">{p.desc}</div>
                  <div className="dk-tag-row">
                    {p.stack.map((s, i) => (
                      <Tag key={s} color={["cyan", "amber", "violet"][i % 3]}>
                        {s}
                      </Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* SKILLS */}
          <section id="skills" data-id="skills" ref={(el) => (sectionRefs.current.skills = el)} className="dk-section">
            <SectionHeader n="04" comment="skills.json" />
            <div className="dk-skills-grid">
              <div className="dk-skill-block">
                <div className="dk-skill-key">"languages"<span>:</span></div>
                <div className="dk-tag-row">
                  {SKILLS.languages.map((s) => <Tag key={s} color="amber">{s}</Tag>)}
                </div>
              </div>
              <div className="dk-skill-block">
                <div className="dk-skill-key">"web_technologies"<span>:</span></div>
                <div className="dk-tag-row">
                  {SKILLS.web.map((s) => <Tag key={s} color="cyan">{s}</Tag>)}
                </div>
              </div>
              <div className="dk-skill-block">
                <div className="dk-skill-key">"tools_and_platforms"<span>:</span></div>
                <div className="dk-tag-row">
                  {SKILLS.tools.map((s) => <Tag key={s} color="violet">{s}</Tag>)}
                </div>
              </div>
              <div className="dk-skill-block">
                <div className="dk-skill-key">"cs_fundamentals"<span>:</span></div>
                <div className="dk-tag-row">
                  {SKILLS.fundamentals.map((s) => <Tag key={s} color="amber">{s}</Tag>)}
                </div>
              </div>
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section id="achievements" data-id="achievements" ref={(el) => (sectionRefs.current.achievements = el)} className="dk-section">
            <SectionHeader n="05" comment="achievements.md" />
            <div className="dk-ach-list">
              {ACHIEVEMENTS.map((a) => (
                <div className="dk-ach-item" key={a.title}>
                  <Circle size={8} className="dk-ach-icon" fill="currentColor" />
                  <div>
                    <div className="dk-ach-title">{a.title}</div>
                    <div className="dk-ach-detail">{a.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VOLUNTEER */}
          <section id="volunteer" data-id="volunteer" ref={(el) => (sectionRefs.current.volunteer = el)} className="dk-section">
            <SectionHeader n="06" comment="volunteer.yml" />
            <div className="dk-vol-card">
              <div className="dk-vol-marker">-</div>
              <div>
                <div className="dk-vol-role">Graphic and Media Lead</div>
                <div className="dk-vol-org">AssetMerkle, IGDTUW</div>
                <div className="dk-vol-desc">Created branding and visual assets for 10+ hackathons and tech events.</div>
                <div className="dk-vol-date">Aug 2024 – Present</div>
              </div>
            </div>
            <div className="dk-vol-card">
              <div className="dk-vol-marker">-</div>
              <div>
                <div className="dk-vol-role">DSA Mentor</div>
                <div className="dk-vol-org">Protégé, IGDTUW</div>
                <div className="dk-vol-desc">Mentored juniors on DSA, algorithm design, and coding contests.</div>
                <div className="dk-vol-date">Feb 2026 – Apr 2026</div>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" data-id="contact" ref={(el) => (sectionRefs.current.contact = el)} className="dk-section">
            <SectionHeader n="07" comment="contact.sh" />
            <div className="dk-contact-term">
              <div className="dk-terminal-bar">
                <div className="dk-dots">
                  <div className="dk-dot" style={{ background: "#E8615D" }} />
                  <div className="dk-dot" style={{ background: "#E8A33D" }} />
                  <div className="dk-dot" style={{ background: "#6FD8C7" }} />
                </div>
                <span className="dk-terminal-title">bash</span>
              </div>
              <div className="dk-contact-body">
                <div><span style={{ color: "#6FD8C7" }}>$</span> echo $EMAIL</div>
                <div style={{ marginBottom: 10 }}>
                  <a href="mailto:kotrudiya@gmail.com">kotrudiya@gmail.com</a>
                </div>
                <div><span style={{ color: "#6FD8C7" }}>$</span> open --socials</div>
                <div style={{ display: "flex", gap: 18, marginTop: 4 }}>
                  <a href="https://github.com/diyakotru" target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href="https://www.linkedin.com/in/diya-kotru-9059a2322/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="#" target="_blank" rel="noopener noreferrer">LeetCode</a>
                </div>
              </div>
            </div>
          </section>

          <div className="dk-footer">
            built with react · designed like a codebase · © {new Date().getFullYear()} Diya Kotru
          </div>
        </main>
      </div>
    </div>
  );
}
