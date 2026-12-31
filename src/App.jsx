import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  CloudSun,
  GalleryVerticalEnd,
  Home,
  Layers3,
  MessageCircle,
  Music2,
  NotebookPen,
  Orbit,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FeatureScreen, HomeScreen } from "./components/astro-pages";
import { WelcomeScreen } from "./components/welcome-screen";
import "./index.css";
import "./App.css";

const navItems = [
  { icon: Home, label: "Home" },
  { icon: MessageCircle, label: "Chat" },
  { icon: NotebookPen, label: "Notes" },
  { icon: CalendarDays, label: "Calendar" },
  { icon: CloudSun, label: "Weather" },
  { icon: Layers3, label: "Flashcards" },
  { icon: GalleryVerticalEnd, label: "Gallery" },
  { icon: Music2, label: "Music" },
  { icon: Sparkles, label: "Space Facts" },
];

const facts = [
  {
    image: "photo-1519681393784-d120267933ba",
    category: "GALAXIES",
    title: "A universe of islands",
    text: "The Milky Way is about 100,000 light-years across and may contain 100–400 billion stars.",
  },
  {
    image: "https://cdn.eso.org/images/large/eso1907a.jpg",
    category: "BLACK HOLES",
    title: "Time bends nearby",
    text: "To a distant observer, time appears to slow down near the event horizon of a black hole.",
  },
  {
    image: "photo-1462331940025-496dfbfc7564",
    category: "STARS",
    title: "Stardust, quite literally",
    text: "Many elements in your body were forged in the cores of stars that lived long before our Sun.",
  },
];

function StardustCursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!query.matches || reducedMotion.matches) return undefined;

    const root = document.documentElement;
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    let lastParticle = 0;
    let clickTimer;

    root.classList.add("stardust-cursor-active");

    function moveCursor(event) {
      cursor.style.transform = `translate3d(${event.clientX - 15}px, ${event.clientY - 15}px, 0)`;
      cursor.classList.add("is-visible");
      cursor.classList.toggle(
        "is-hovering",
        Boolean(event.target.closest("button, a, input, textarea, [role='link']")),
      );

      const now = performance.now();
      if (now - lastParticle < 42) return;
      lastParticle = now;
      const particle = document.createElement("span");
      particle.className = `stardust-particle stardust-particle--${Math.floor(Math.random() * 3)}`;
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      trail.append(particle);
      particle.addEventListener("animationend", () => particle.remove(), { once: true });
    }

    function clickStart() {
      cursor.classList.add("is-clicking");
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => cursor.classList.remove("is-clicking"), 180);
    }

    function pointerLeave() {
      cursor.classList.remove("is-visible", "is-hovering", "is-clicking");
    }

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("pointerdown", clickStart, { passive: true });
    window.addEventListener("pointercancel", pointerLeave);
    window.addEventListener("pointerleave", pointerLeave);
    window.addEventListener("blur", pointerLeave);

    return () => {
      root.classList.remove("stardust-cursor-active");
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerdown", clickStart);
      window.removeEventListener("pointercancel", pointerLeave);
      window.removeEventListener("pointerleave", pointerLeave);
      window.removeEventListener("blur", pointerLeave);
      window.clearTimeout(clickTimer);
    };
  }, []);

  return (
    <>
      <div className="stardust-trail" ref={trailRef} aria-hidden="true" />
      <div className="stardust-cursor" ref={cursorRef} aria-hidden="true">
        <span className="stardust-cursor__halo" />
        <span className="stardust-cursor__ring" />
        <span className="stardust-cursor__star">✦</span>
      </div>
    </>
  );
}

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeNav, setActiveNav] = useState("Home");
  const [dawnMode, setDawnMode] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [audioError, setAudioError] = useState("");
  const [volume, setVolume] = useState(0.45);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef(null);
  const [reply, setReply] = useState(
    () => localStorage.getItem("astro-reply") || "Hi! I'm Astro. Your little corner of the universe is looking lovely today.",
  );
  const [clock, setClock] = useState(() =>
    new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" }).format(new Date()),
  );

  useEffect(() => {
    localStorage.setItem("astro-reply", reply);
  }, [reply]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" }).format(new Date()));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeNav]);

  async function sendMessage(text, history) {
    const endpoint = import.meta.env.VITE_ASTRO_API_URL;
    if (!endpoint) {
      throw new Error("Astro AI is not configured yet. Set VITE_ASTRO_API_URL after deploying the Cloudflare Worker.");
    }

    let response;
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }),
      });
    } catch {
      throw new Error("Could not reach Astro AI. Check your connection and try again.");
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "Astro AI could not respond right now. Please try again.");
    }
    if (typeof data.reply !== "string" || !data.reply.trim()) {
      throw new Error("Astro AI returned an empty reply. Please try again.");
    }

    setReply(data.reply);
    return data.reply;
  }

  async function startPlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError("");
    try {
      audio.volume = volume;
      await audio.play();
      setPlaying(true);
    } catch (error) {
      setAudioError(error instanceof Error ? error.message : "Interstellar audio could not be played.");
      setPlaying(false);
    }
  }

  function togglePlayback() {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      void startPlayback();
    }
  }

  function changeVolume(value) {
    const nextVolume = Number(value) / 100;
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  }

  function seekAudio(value) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const time = (Number(value) / 100) * audio.duration;
    audio.currentTime = time;
    setAudioProgress(time);
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  }

  function changeFact(amount) {
    setFactIndex((index) => (index + amount + facts.length) % facts.length);
  }

  function createRipple(event) {
    if (event.button !== 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!(event.target instanceof Element)) return;
    const icon = event.target.closest("svg");
    if (!(icon instanceof SVGSVGElement)) return;

    const rect = icon.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const viewBox = icon.viewBox.baseVal;
    const width = viewBox.width || rect.width;
    const height = viewBox.height || rect.height;
    const x = ((event.clientX - rect.left) / rect.width) * width;
    const y = ((event.clientY - rect.top) / rect.height) * height;
    const radius = Math.max(1, Math.min(width, height) * 0.42);
    icon.style.overflow = "hidden";
    icon.style.borderRadius = "50%";

    for (let index = 0; index < 3; index += 1) {
      const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      ring.setAttribute("cx", String(x));
      ring.setAttribute("cy", String(y));
      ring.setAttribute("r", String(radius));
      ring.setAttribute("class", `icon-ripple-ring icon-ripple-ring--${index + 1}`);
      icon.append(ring);
      let cleanupTimer;
      const cleanup = () => {
        ring.remove();
        if (!icon.querySelector(".icon-ripple-ring")) {
          icon.style.removeProperty("overflow");
          icon.style.removeProperty("border-radius");
        }
        window.clearTimeout(cleanupTimer);
      };
      ring.addEventListener("animationend", cleanup, { once: true });
      cleanupTimer = window.setTimeout(cleanup, 550);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/interstellar.mp3`}
        preload="auto"
        loop
        onTimeUpdate={(event) => setAudioProgress(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setAudioDuration(event.currentTarget.duration)}
        onPlay={() => { setAudioError(""); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setAudioError("Interstellar audio could not be loaded. Check that public/audio/interstellar.mp3 exists.");
        }}
      />
      {showWelcome ? (
        <>
          <WelcomeScreen
            onEnter={() => { setActiveNav("Home"); setShowWelcome(false); }}
            onBeginEnter={() => { void startPlayback(); }}
            onPointerDownCapture={createRipple}
          />
          <StardustCursor />
        </>
      ) : (
        <main
          className={`astro-dashboard ${activeNav === "Home" ? "astro-dashboard--home" : ""} ${dawnMode ? "astro-dashboard--dawn" : ""}`}
          onPointerDownCapture={createRipple}
        >
          <StardustCursor />
          <aside className="sidebar">
            <button
              className="sidebar-brand"
              type="button"
              aria-label="Return to the Astro intro"
              onClick={() => { setActiveNav("Home"); setShowWelcome(true); }}
            >
              <span className="sidebar-brand__mark"><Orbit size={19} /></span>
              <span className="sidebar-brand__text"><strong>ASTRO</strong><small>Comfort Orbit</small></span>
            </button>
            <p className="sidebar-label">YOUR SPACE</p>
            <nav className="sidebar-nav" aria-label="Main navigation">
              {navItems.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className={`sidebar-link ${activeNav === label ? "is-active" : ""}`}
                  type="button"
                  aria-label={label}
                  aria-current={activeNav === label ? "page" : undefined}
                  onClick={() => setActiveNav(label)}
                >
                  <Icon size={16} strokeWidth={1.7} /><span>{label}</span>
                </button>
              ))}
            </nav>
            <div className="sidebar-bottom">
              <div className="sidebar-status"><span /> All systems peaceful</div>
              <p>Made for slow mornings<br />and very big thoughts.</p>
            </div>
          </aside>

          <div className="dashboard-content">
            <header className="dashboard-topbar">
              <button
                className="topbar-brand"
                type="button"
                onClick={() => { setActiveNav("Home"); setShowWelcome(true); }}
                aria-label="Return to the intro"
              >
                <Orbit size={16} /><span>ASTRO <i>Comfort Orbit</i></span>
              </button>
              <div className="topbar-actions">
                <div className="date-chip">
                  <span>{clock}</span>
                  <small>{new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(new Date())}</small>
                </div>
                <button
                  className="background-music-toggle"
                  type="button"
                  aria-label={playing ? "Mute background music" : "Play background music"}
                  aria-pressed={playing}
                  onClick={togglePlayback}
                >
                  {playing ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
                <button
                  className="theme-toggle"
                  type="button"
                  aria-label={dawnMode ? "Switch to night mode" : "Switch to dawn mode"}
                  aria-pressed={dawnMode}
                  onClick={() => setDawnMode((current) => !current)}
                >
                  {dawnMode ? "☾" : "☼"}
                </button>
              </div>
            </header>
            {audioError && <p className="audio-error" role="alert">{audioError}</p>}
            <section className="active-screen" key={activeNav}>
              {activeNav === "Home" ? (
                <HomeScreen
                  onNavigate={setActiveNav}
                  reply={reply}
                  playing={playing}
                  onPlay={togglePlayback}
                  audioProgress={audioProgress}
                  audioDuration={audioDuration}
                  formatTime={formatTime}
                  fact={facts[factIndex]}
                />
              ) : (
                <FeatureScreen
                  page={activeNav}
                  onMessage={sendMessage}
                  reply={reply}
                  playing={playing}
                  onPlay={togglePlayback}
                  factIndex={factIndex}
                  onFact={changeFact}
                  volume={volume}
                  audioError={audioError}
                  audioProgress={audioProgress}
                  audioDuration={audioDuration}
                  formatTime={formatTime}
                  onSeek={seekAudio}
                  onVolume={changeVolume}
                />
              )}
            </section>
          </div>
        </main>
      )}
    </>
  );
}

export default App;
