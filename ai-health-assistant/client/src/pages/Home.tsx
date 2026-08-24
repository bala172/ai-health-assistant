// Quiet Clinical design: editorial healthcare structure, warm bone-white surfaces, sea-glass teal guidance, and reassuring micro-interactions.
import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Droplets,
  FileText,
  HeartPulse,
  Leaf,
  Menu,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  SunMedium,
  Thermometer,
  UserRound,
  Wind,
  X,
} from "lucide-react";

type View = "overview" | "consultation" | "checkins" | "resources";
type Message = { role: "assistant" | "user"; text: string; time: string };

const navItems: { label: string; view: View; icon: typeof Activity }[] = [
  { label: "Overview", view: "overview", icon: Activity },
  { label: "Consultation", view: "consultation", icon: MessageCircle },
  { label: "Check-ins", view: "checkins", icon: CalendarDays },
  { label: "Resources", view: "resources", icon: FileText },
];

const initialMessages: Message[] = [
  {
    role: "assistant",
    text: "Hi Alex. I’m here to help you think through what you’re feeling. I can offer general information and help you decide what to do next — I can’t diagnose or replace a clinician.",
    time: "09:14",
  },
  {
    role: "user",
    text: "I’ve had a mild headache since yesterday afternoon. It feels like pressure around my forehead.",
    time: "09:16",
  },
  {
    role: "assistant",
    text: "Thanks for sharing the context. Before we explore common possibilities, has anything else changed — your sleep, hydration, screen time, temperature, or vision?",
    time: "09:16",
  },
];

const suggestions = [
  "I’m feeling unusually tired",
  "Help me prepare for a doctor visit",
  "What should I track this week?",
];

type ResponseIntent = "urgent" | "headache" | "respiratory" | "stomach" | "fatigue" | "anxiety" | "dizziness" | "rash" | "medication" | "appointment" | "hydration" | "greeting" | "general";

const includesAny = (text: string, terms: string[]) => terms.some(term => {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
});

function detectIntent(input: string): ResponseIntent {
  const text = input.toLowerCase().trim();
  if (includesAny(text, ["chest pain", "trouble breathing", "can't breathe", "cannot breathe", "difficulty breathing", "shortness of breath", "one-sided weakness", "face droop", "slurred speech", "fainted", "passed out", "severe allergic", "swollen tongue", "blue lips", "worst headache", "sudden severe headache", "neck stiffness with fever", "hurt myself", "harm myself", "suicidal", "suicide"])) return "urgent";
  if (includesAny(text, ["headache", "migraine", "head pain", "pressure around my forehead", "pressure in my head"])) return "headache";
  if (includesAny(text, ["cough", "cold", "flu", "fever", "sore throat", "congestion", "runny nose", "breathing"])) return "respiratory";
  if (includesAny(text, ["nausea", "vomit", "vomiting", "diarrhea", "stomach", "abdominal pain", "belly pain", "constipation"])) return "stomach";
  if (includesAny(text, ["tired", "fatigue", "low energy", "exhausted", "sleepy", "can't sleep", "cannot sleep", "insomnia"])) return "fatigue";
  if (includesAny(text, ["anxious", "anxiety", "stressed", "stress", "panic", "overwhelmed", "racing thoughts"])) return "anxiety";
  if (includesAny(text, ["dizzy", "dizziness", "lightheaded", "light-headed", "vertigo", "off balance"])) return "dizziness";
  if (includesAny(text, ["rash", "hives", "itchy", "itching", "red spots", "swelling"])) return "rash";
  if (includesAny(text, ["medication", "medicine", "pill", "dose", "side effect", "drug"])) return "medication";
  if (includesAny(text, ["doctor", "appointment", "clinician", "prepare for a visit", "medical visit"])) return "appointment";
  if (includesAny(text, ["hydration", "dehydrated", "dehydration", "water", "fluids", "cups of water"])) return "hydration";
  if (includesAny(text, ["hi", "hello", "hey", "good morning", "good afternoon"])) return "greeting";
  return "general";
}

function buildAssistantReply(input: string): string {
  switch (detectIntent(input)) {
    case "urgent":
      return "Some of the symptoms you mentioned can need urgent assessment. If you have chest pain, trouble breathing, signs of a stroke, fainting, a severe allergic reaction, a sudden severe headache, or you may hurt yourself, call your local emergency number now. If you feel unsafe, move near another person and tell them what is happening. Aria cannot assess an emergency.";
    case "headache":
      return "Pressure-like headaches can have several possible contributors, such as tension, hydration changes, sleep changes, or screen and vision strain. I can’t identify the cause from chat. For now, note when it started, its intensity, sleep, fluids, screen time, and anything that makes it better or worse. A cool or quiet environment and gentle hydration may be reasonable if those are safe for you.\n\nA few details would help: did it begin suddenly, is it getting worse, and do you have fever, stiff neck, weakness, confusion, fainting, or new vision or speech changes? Those warning signs need urgent care.";
    case "respiratory":
      return "Cough, congestion, sore throat, and fever can occur with different infections or irritations, so the pattern and timing matter more than one symptom. Track your temperature if you can, when symptoms began, breathing changes, fluids, and whether things are improving or worsening. Rest and fluids may help if they are appropriate for you; check with a pharmacist or clinician before using medicines, especially if you have other conditions or take regular medication.\n\nPlease tell me: your highest temperature, how long this has been going on, whether you are short of breath, and whether you can keep fluids down. Seek urgent care for significant breathing difficulty, blue lips, confusion, severe weakness, or dehydration.";
    case "stomach":
      return "Stomach symptoms can have many causes. The safest first step is to track the timing, pain location and intensity, vomiting or diarrhea, fever, recent foods, and any blood. Small sips of fluid can be easier to tolerate than a large amount at once, if fluids are safe for you.\n\nCan you share when this started, whether the pain is severe or localized, how often you’ve vomited or had diarrhea, and whether you can keep fluids down? Seek prompt care for severe or worsening pain, blood or black stools, repeated vomiting, fainting, confusion, or signs of dehydration.";
    case "fatigue":
      return "Feeling tired can be linked to sleep, stress, recent illness, hydration, food intake, medication effects, or other health factors. It helps to note when it began, your sleep length and quality, energy changes through the day, and what activities make it better or worse.\n\nHow long has this been happening, has it changed suddenly, and do you also have shortness of breath, chest pain, fainting, unusual bleeding, confusion, or a major change in mood? Sudden or severe symptoms deserve prompt professional assessment.";
    case "anxiety":
      return "That sounds difficult to carry. For the next few minutes, try sitting somewhere safe, letting your shoulders drop, and breathing out a little longer than you breathe in. You can also name five things you see, four you feel, and three you hear. These steps may help settle the moment, but they do not diagnose the cause.\n\nIf this feels new, severe, keeps returning, or comes with chest pain, fainting, trouble breathing, confusion, or thoughts of harming yourself, seek urgent help. What was happening just before the feeling started, and what would help you feel safer right now?";
    case "dizziness":
      return "If you feel dizzy or lightheaded, sit or lie down somewhere safe and avoid driving, climbing, or standing quickly until it passes. Note when it began, whether the room feels like it is spinning, recent fluids and meals, new medicines, and any triggers.\n\nDid you faint, have chest pain, severe headache, weakness on one side, trouble speaking, new vision changes, or an irregular heartbeat? Those symptoms need urgent care. Otherwise, tell me whether this is spinning vertigo or more like feeling faint, and how long each episode lasts.";
    case "rash":
      return "For a new rash, note when it appeared, where it started, whether it is itchy or painful, new products or medicines, and whether it is spreading. Avoid adding new creams or products until you have more context, and take a photo so you can compare changes.\n\nIf the rash comes with trouble breathing, swelling of the lips or tongue, blistering, skin peeling, high fever, confusion, or rapid spread, seek urgent care. What does it look and feel like, and did anything new touch your skin or enter your routine?";
    case "medication":
      return "I can help you organize medication questions, but I shouldn’t tell you to start, stop, or change a prescription based only on chat. Please share the medication name, why you take it, when you started or last took it, and the symptom or side effect you noticed. A pharmacist is often the fastest person to check interactions and label directions.\n\nIf you have trouble breathing, facial or tongue swelling, fainting, severe confusion, or a rapidly worsening reaction after a medicine, seek urgent care now.";
    case "appointment":
      return "A concise appointment note usually includes four things: what you noticed, when it started, how it has changed, and what you want to understand. Bring a medication list, relevant conditions or allergies, a short symptom timeline, and your top two questions.\n\nIf you tell me the topic, I can help turn it into a clear note. What is the main concern, when did it begin, and what would a useful answer from the clinician look like?";
    case "hydration":
      return "Hydration needs vary with activity, weather, illness, medications, and health conditions, so a single cup target is not right for everyone. Take fluids regularly if they are safe for you and note whether you are urinating normally, feeling thirsty, or losing fluids through vomiting, diarrhea, sweating, or fever. If a clinician has given you a fluid limit, follow that plan instead.\n\nPlease share what changed and whether you have dizziness, fainting, confusion, very little urine, or can’t keep fluids down. Those signs can need prompt medical care.";
    case "greeting":
      return "Hi — I’m ready to help you organize a health question. Tell me what you’re noticing, when it started, how intense it feels, and anything else that changed around the same time. I’ll offer general information and next-step questions, not a diagnosis.";
    default:
      return "I can help you think through a health question, but I can’t diagnose or replace a clinician. Start with: what you’re noticing, when it started, how intense it is, what makes it better or worse, and any related symptoms or new medicines.\n\nIf you share those details, I can help organize the context and suggest what to monitor or discuss with a qualified clinician. If symptoms are severe, sudden, or feel unsafe, seek urgent care instead.";
  }
}
function Sidebar({ activeView, onChange, open, onClose }: { activeView: View; onChange: (view: View) => void; open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`app-sidebar ${open ? "is-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark-wrap"><img src="/manus-storage/aria-mark_450a78fe.png" alt="" className="brand-mark" /></div>
          <div><div className="brand-name-line"><div className="brand-name">aria</div><svg className="brand-pulse" viewBox="0 0 44 10" aria-hidden="true"><path d="M1 5h8l3-4 4 8 4-7 3 3h20" /></svg></div><div className="brand-caption">health companion</div></div>
          <button className="mobile-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="workspace-switcher" role="button" tabIndex={0}>
          <div className="workspace-avatar">A</div>
          <div><span className="eyebrow">Workspace</span><strong>Alex’s care space</strong></div>
          <ChevronDown size={16} className="muted-icon" />
        </div>

        <div className="nav-label">Your space</div>
        <nav className="primary-nav" aria-label="Primary navigation">
          {navItems.map(({ label, view, icon: Icon }) => (
            <button key={view} className={`nav-item ${activeView === view ? "active" : ""}`} onClick={() => { onChange(view); onClose(); }}>
              <Icon size={18} strokeWidth={activeView === view ? 2.2 : 1.8} /><span>{label}</span>
              {view === "consultation" && <span className="nav-dot" aria-label="New consultation update" />}
            </button>
          ))}
        </nav>

        <div className="nav-label nav-label-spaced">Quick access</div>
        <nav className="secondary-nav" aria-label="Quick access">
          <button className="nav-item" onClick={() => onChange("consultation")}><Plus size={17} /><span>Start a new consult</span></button>
          <button className="nav-item" onClick={() => onChange("resources")}><CircleHelp size={17} /><span>How aria works</span></button>
        </nav>

        <div className="sidebar-spacer" />
        <div className="safety-note">
          <div className="safety-icon"><ShieldCheck size={16} /></div>
          <div><strong>Safety comes first</strong><p>Aria is for information, not diagnosis or emergency care.</p></div>
        </div>
        <div className="profile-row"><div className="profile-avatar">AM</div><div className="profile-copy"><strong>Alex Morgan</strong><span>Personal plan</span></div><MoreHorizontal size={18} className="muted-icon" /></div>
      </aside>
    </>
  );
}

function Topbar({ onMenu, activeView }: { onMenu: () => void; activeView: View }) {
  const label = navItems.find(item => item.view === activeView)?.label ?? "Overview";
  return <header className="topbar">
    <button className="menu-button" aria-label="Open navigation" onClick={onMenu}><Menu size={21} /></button>
    <div className="topbar-identity"><img src="/manus-storage/aria-mark_450a78fe.png" alt="" /><span>aria</span><svg className="topbar-pulse" viewBox="0 0 44 10" aria-hidden="true"><path d="M1 5h8l3-4 4 8 4-7 3 3h20" /></svg></div><div className="breadcrumb"><span>Care space</span><span className="breadcrumb-slash">/</span><strong>{label}</strong></div>
    <div className="topbar-actions">
      <button className="topbar-search" aria-label="Search"><Search size={18} /><span>Search your care space</span><kbd>⌘ K</kbd></button>
      <button className="icon-button" aria-label="Notifications"><Bell size={18} /><span className="notification-pip" /></button>
      <div className="topbar-avatar">AM</div>
    </div>
  </header>;
}

function PageHeading({ eyebrow, title, body, action }: { eyebrow: string; title: string; body: string; action?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow teal-text">{eyebrow}</div><h1>{title}</h1><p>{body}</p></div>{action}</div>;
}

function Overview({ onStart }: { onStart: () => void }) {
  return <>
    <section className="overview-hero">
      <div className="hero-copy">
        <div className="eyebrow teal-text"><span className="live-dot" />Personal care space · Monday, 24 August</div>
        <h1>Let’s make sense of <em>what you’re feeling.</em></h1>
        <p>Start with a question, a symptom, or a change you’ve noticed. Aria helps you organize the context and think through your next step.</p>
        <div className="hero-actions"><button className="primary-button" onClick={onStart}><MessageCircle size={17} />Start a consultation<ArrowUpRight size={16} /></button><button className="quiet-button" onClick={() => document.getElementById("context")?.scrollIntoView({ behavior: "smooth" })}>View your context</button></div>
        <div className="hero-trust"><ShieldCheck size={15} /><span>Your conversations stay in your care space.</span></div><div className="hero-safety-note"><div className="safety-icon"><ShieldCheck size={15} /></div><span><strong>Informational support only.</strong> Aria never diagnoses. If something feels severe or urgent, contact a qualified clinician promptly.</span></div>
      </div>
      <div className="hero-image-wrap"><img src="/manus-storage/aria-health-hero_cdfba8eb.jpg" alt="A calm, daylight care journal scene" /><div className="hero-image-caption"><span>Today’s care note</span><strong>Small context can make a big difference.</strong></div></div>
    </section><div className="pulse-divider" aria-hidden="true"><span /><svg viewBox="0 0 104 12"><path d="M1 6h28l5-5 5 10 6-9 6 4h52" /></svg><span /></div>

    <section className="metric-strip" aria-label="Today’s health context">
      <div className="metric-item"><div className="metric-icon teal"><Clock3 size={17} /></div><div><span>Sleep</span><strong>7h 42m</strong></div><small className="metric-positive">Within range</small></div>
      <div className="metric-item"><div className="metric-icon blue"><Droplets size={17} /></div><div><span>Hydration</span><strong>5 <small>/ 8 cups</small></strong></div><small className="metric-attention">2 cups to goal</small></div>
      <div className="metric-item"><div className="metric-icon apricot"><SunMedium size={17} /></div><div><span>Energy</span><strong>Steady</strong></div><small className="metric-positive">Above baseline</small></div>
      <div className="metric-item"><div className="metric-icon ink"><HeartPulse size={17} /></div><div><span>Resting heart rate</span><strong>68 <small>bpm</small></strong></div><small>Typical</small></div>
    </section>

    <section className="section-block" id="context">
      <div className="section-header"><div><div className="eyebrow">A clearer picture</div><h2>Your care context</h2></div><button className="text-button">Edit context <ArrowUpRight size={15} /></button></div>
      <div className="insight-grid">
        <article className="context-card">
          <div className="context-image"><img src="/manus-storage/aria-care-context_50adcd85.jpg" alt="Hands resting around a warm ceramic mug" /><div className="image-chip"><Leaf size={14} />Gentle reminder</div></div>
          <div className="context-content"><div className="card-kicker"><span className="small-pulse" />Last updated today</div><h3>A little more rest may help you notice the pattern.</h3><p>Your recent check-ins show a consistent sleep rhythm. Keep an eye on how your energy changes after busy or screen-heavy days.</p><button className="inline-link" onClick={() => {}}>See the pattern <ArrowUpRight size={14} /></button></div>
        </article>
        <article className="step-card">
          <div className="step-card-top"><div><div className="eyebrow teal-text">A small step for today</div><h3>Take a two-minute reset.</h3></div><div className="step-number">01</div></div>
          <div className="breath-visual"><div className="breath-ring ring-one" /><div className="breath-ring ring-two" /><div className="breath-core"><Wind size={23} /><span>4 — 4</span></div></div>
          <p>Inhale for four counts, exhale for four. A simple pause can give your body and your notes a clearer baseline.</p><button className="secondary-button"><span>Begin reset</span><ArrowUpRight size={16} /></button>
        </article>
      </div>
    </section>

    <section className="section-block threads-block">
      <div className="section-header"><div><div className="eyebrow">Keep the thread</div><h2>Recent consultations</h2></div><button className="text-button" onClick={onStart}>New consultation <Plus size={15} /></button></div>
      <div className="thread-list">
        <button className="thread-row" onClick={onStart}><div className="thread-icon"><Thermometer size={17} /></div><div className="thread-copy"><strong>Mild headache & hydration</strong><span>Yesterday · 8 messages</span></div><span className="thread-status">In progress</span><ArrowUpRight size={16} className="thread-arrow" /></button>
        <button className="thread-row" onClick={onStart}><div className="thread-icon apricot-bg"><Stethoscope size={17} /></div><div className="thread-copy"><strong>Questions for my appointment</strong><span>18 Aug · 5 messages</span></div><span className="thread-status neutral">Saved note</span><ArrowUpRight size={16} className="thread-arrow" /></button>
      </div>
    </section>
  </>;
}

function Consultation({ messages, draft, setDraft, onSend, isTyping }: { messages: Message[]; draft: string; setDraft: (value: string) => void; onSend: () => void; isTyping: boolean }) {
  return <>
    <PageHeading eyebrow="Guided conversation" title="A focused conversation" body="Share what you’re noticing. I’ll help you organize the details and identify useful next steps." action={<button className="quiet-button"><FileText size={16} />Save notes</button>} />
    <div className="consult-layout">
      <section className="chat-panel">
        <div className="chat-header"><div className="assistant-identity"><div className="assistant-avatar"><Sparkles size={18} /></div><div><strong>Aria assistant</strong><span><span className="live-dot" />Available for general guidance</span></div></div><button className="icon-button" aria-label="More conversation options"><MoreHorizontal size={18} /></button></div>
        <div className="chat-body" aria-live="polite" aria-busy={isTyping}>
          <div className="date-divider"><span>Today</span></div>
          {messages.map((message, index) => <div key={`${message.time}-${index}`} className={`message-row ${message.role === "user" ? "user-message" : ""}`}><div className="message-avatar">{message.role === "assistant" ? <Sparkles size={14} /> : "AM"}</div><div className="message-stack"><div className="message-bubble">{message.text}</div><span className="message-time">{message.time}</span></div></div>)}
          {isTyping && <div className="message-row"><div className="message-avatar"><Sparkles size={14} /></div><div className="typing-bubble" aria-label="Aria is preparing a response"><span /><span /><span /></div></div>}
        </div>
        <div className="suggestion-row">{suggestions.map(suggestion => <button key={suggestion} className="suggestion-chip" onClick={() => setDraft(suggestion)}>{suggestion}</button>)}</div>
        <div className="composer-wrap"><div className="composer"><textarea value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); onSend(); } }} placeholder="Share what you’re noticing…" rows={1} aria-label="Type your health question" /><button className="mic-button" aria-label="Use voice input"><Mic size={18} /></button><button className="send-button" onClick={onSend} disabled={isTyping} aria-label="Send message"><Send size={17} /></button></div><span className="composer-note"><ShieldCheck size={13} />General information only · Not a diagnosis</span></div>
      </section>
      <aside className="consult-side">
        <div className="side-card context-mini"><div className="side-card-heading"><span className="eyebrow teal-text">Conversation context</span><button className="icon-button small" aria-label="Edit context"><MoreHorizontal size={16} /></button></div><div className="context-line"><span>Started</span><strong>Today, 09:14</strong></div><div className="context-line"><span>Topic</span><strong>Headache & pressure</strong></div><div className="context-line"><span>Intensity</span><strong>2 / 10 <span className="soft-label">Mild</span></strong></div><div className="context-line"><span>Duration</span><strong>Since yesterday</strong></div></div>
        <div className="side-card safety-side"><div className="safety-icon"><ShieldCheck size={16} /></div><div><strong>When to seek urgent care</strong><p>If symptoms become severe, sudden, or feel unsafe, contact local emergency services or a clinician promptly.</p><button className="inline-link">View safety guide <ArrowUpRight size={14} /></button></div></div>
        <div className="side-card api-note"><div className="api-status"><span className="live-dot" />Response engine</div><strong>Local demo mode</strong><p>This interface is ready to connect to a Spring Boot REST endpoint when your backend is available.</p><code>POST /api/consultations</code></div>
      </aside>
    </div>
  </>;
}

function Checkins() {
  return <>
    <PageHeading eyebrow="Patterns over time" title="Your check-ins" body="Small notes become more useful when you can see them together." action={<button className="primary-button"><Plus size={17} />Log a check-in</button>} />
    <section className="checkin-summary"><div className="summary-intro"><div className="eyebrow teal-text">This week</div><h2>Mostly steady.</h2><p>Your energy and sleep have stayed close to your usual rhythm.</p></div><div className="mini-bars" aria-label="Weekly energy pattern"><div className="bar-col"><span style={{ height: "42%" }} /><small>M</small></div><div className="bar-col"><span style={{ height: "65%" }} /><small>T</small></div><div className="bar-col"><span style={{ height: "52%" }} /><small>W</small></div><div className="bar-col active"><span style={{ height: "78%" }} /><small>T</small></div><div className="bar-col"><span style={{ height: "69%" }} /><small>F</small></div><div className="bar-col"><span style={{ height: "56%" }} /><small>S</small></div><div className="bar-col"><span style={{ height: "71%" }} /><small>S</small></div></div></section>
    <section className="checkin-grid"><div className="checkin-card"><div className="checkin-card-top"><div><div className="eyebrow">Sleep quality</div><h3>7.8 <span>/ 10</span></h3></div><div className="metric-icon teal"><Clock3 size={17} /></div></div><div className="progress-line"><span style={{ width: "78%" }} /></div><p>Up slightly from last week</p></div><div className="checkin-card"><div className="checkin-card-top"><div><div className="eyebrow">Energy level</div><h3>7.1 <span>/ 10</span></h3></div><div className="metric-icon apricot"><SunMedium size={17} /></div></div><div className="progress-line apricot-line"><span style={{ width: "71%" }} /></div><p>Within your usual range</p></div><div className="checkin-card"><div className="checkin-card-top"><div><div className="eyebrow">Mood note</div><h3>Steady</h3></div><div className="metric-icon blue"><Leaf size={17} /></div></div><div className="mood-pills"><span className="selected">Calm</span><span>Focused</span><span>Low-key</span></div><p>Last logged this morning</p></div></section>
    <section className="log-card"><div className="section-header"><div><div className="eyebrow">Your notes</div><h2>Recent check-ins</h2></div><button className="text-button">View all <ArrowUpRight size={15} /></button></div><div className="log-row"><div className="log-date"><strong>24</strong><span>AUG</span></div><div className="log-main"><strong>“A little foggy after lunch.”</strong><span>Energy · 6 / 10 · Added 14:22</span></div><span className="log-tag">Energy</span></div><div className="log-row"><div className="log-date"><strong>23</strong><span>AUG</span></div><div className="log-main"><strong>“Slept well, woke up once.”</strong><span>Sleep · 8 / 10 · Added 08:04</span></div><span className="log-tag teal-tag">Sleep</span></div></section>
  </>;
}

function Resources() {
  return <>
    <PageHeading eyebrow="Plain-language guidance" title="A calmer place to learn" body="Short, practical resources to help you ask better questions and notice what matters." />
    <div className="resource-feature"><div className="resource-feature-copy"><div className="eyebrow teal-text">Start here</div><h2>How to get more from a health conversation.</h2><p>A useful question is specific, contextual, and honest about uncertainty. This guide helps you prepare without over-researching.</p><button className="primary-button">Read the guide <ArrowUpRight size={16} /></button></div><div className="resource-stamp"><FileText size={24} /><span>Guide<br />01</span></div></div>
    <div className="resource-grid"><article className="resource-card"><div className="resource-icon teal"><ShieldCheck size={19} /></div><div><div className="eyebrow">Safety</div><h3>When to seek urgent care</h3><p>Recognize signals that deserve prompt professional attention.</p><button className="inline-link">Open resource <ArrowUpRight size={14} /></button></div></article><article className="resource-card"><div className="resource-icon apricot"><Stethoscope size={19} /></div><div><div className="eyebrow">Appointments</div><h3>Bring better notes</h3><p>A lightweight template for describing symptoms and timelines.</p><button className="inline-link">Open resource <ArrowUpRight size={14} /></button></div></article><article className="resource-card"><div className="resource-icon blue"><HeartPulse size={19} /></div><div><div className="eyebrow">Foundations</div><h3>Understand your patterns</h3><p>Why consistent check-ins can make changes easier to discuss.</p><button className="inline-link">Open resource <ArrowUpRight size={14} /></button></div></article></div>
  </>;
}

export default function Home() {
  const [activeView, setActiveView] = useState<View>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const startConsultation = () => setActiveView("consultation");
  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed || isTyping) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    const response = buildAssistantReply(trimmed);
    setMessages(prev => [...prev, { role: "user", text: trimmed, time: now }]);
    setDraft("");
    setIsTyping(true);
    window.setTimeout(() => {
      const responseTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
      setMessages(prev => [...prev, { role: "assistant", text: response, time: responseTime }]);
      setIsTyping(false);
    }, 700);
  };

  return <div className="app-shell">
    <Sidebar activeView={activeView} onChange={setActiveView} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    <div className="app-main"><Topbar onMenu={() => setSidebarOpen(true)} activeView={activeView} /><main className="content-wrap">
      {activeView === "overview" && <Overview onStart={startConsultation} />}
      {activeView === "consultation" && <Consultation messages={messages} draft={draft} setDraft={setDraft} onSend={sendMessage} isTyping={isTyping} />}
      {activeView === "checkins" && <Checkins />}
      {activeView === "resources" && <Resources />}
    </main><footer className="app-footer"><span>aria health companion</span><span>Informational support, not medical advice</span><span className="footer-status"><span className="live-dot" />Systems normal</span></footer></div>
  </div>;
}
